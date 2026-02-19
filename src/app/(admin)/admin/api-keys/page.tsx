'use client';

import React, { useState, useMemo } from 'react';
import { authClient } from '@/lib/auth-client';
import toast from 'react-hot-toast';
import { Trash2, Copy, Plus, RefreshCw, Key, Calendar, Search, Shield, CheckCircle2, AlertCircle, Clock, Globe, Terminal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface ApiKey {
    id: string;
    name: string | null;
    prefix: string | null;
    createdAt: Date;
    expiresAt: Date | null;
}

export default function ApiKeysPage() {
    const [keys, setKeys] = useState<ApiKey[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    // Create Dialog State
    const [newKey, setNewKey] = useState<string | null>(null);
    const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
    const [createName, setCreateName] = useState('');
    const [expiresIn, setExpiresIn] = useState<string>('never');
    const [isCreatingKey, setIsCreatingKey] = useState(false);

    // Fetch keys
    const fetchKeys = React.useCallback(async () => {
        setIsLoading(true);
        try {
            const { data, error } = await authClient.apiKey.list();
            if (error) {
                toast.error(error.message || 'Failed to fetch API keys');
                return;
            }
            setKeys(data || []);
        } catch (e) {
            console.error(e);
            toast.error('An error occurred');
        } finally {
            setIsLoading(false);
        }
    }, []);

    // Initial load
    React.useEffect(() => {
        fetchKeys();
    }, [fetchKeys]);

    // Create Key
    const handleCreateKey = async () => {
        if (!createName.trim()) {
            toast.error('Please enter a name for the API key');
            return;
        }

        setIsCreatingKey(true);
        try {
            const expireSeconds = expiresIn === 'never' ? undefined : parseInt(expiresIn, 10);

            const { data, error } = await authClient.apiKey.create({
                name: createName,
                expiresIn: expireSeconds,
            });

            if (error) {
                toast.error(error.message || 'Failed to create API key');
                return;
            }

            setNewKey(data.key);
            setCreateName('');
            setExpiresIn('never');
            fetchKeys(); // Refresh list in background
        } catch (e) {
            console.error(e);
            toast.error('Failed to create key');
        } finally {
            setIsCreatingKey(false);
        }
    };

    // Delete Key
    const handleDeleteKey = async (keyId: string) => {
        if (!confirm('Are you sure you want to revoke this API key? This action is permanent and will break any integrations using it.')) return;

        const toastId = toast.loading('Revoking key...');
        try {
            const { error } = await authClient.apiKey.delete({
                keyId,
            });

            if (error) {
                toast.error(error.message || 'Failed to delete API key', { id: toastId });
                return;
            }

            toast.success('API Key revoked successfully', { id: toastId });
            setKeys(prev => prev.filter(k => k.id !== keyId));
        } catch (e) {
            console.error(e);
            toast.error('Failed to delete key', { id: toastId });
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success('Copied to clipboard');
    };

    // Filtered Keys
    const filteredKeys = useMemo(() => {
        return keys.filter(key =>
            (key.name?.toLowerCase() || '').includes(searchQuery.toLowerCase()) ||
            (key.prefix?.toLowerCase() || '').includes(searchQuery.toLowerCase())
        );
    }, [keys, searchQuery]);

    // Stats
    const stats = useMemo(() => {
        const total = keys.length;
        const active = keys.filter(k => !k.expiresAt || new Date(k.expiresAt) > new Date()).length;
        const expired = total - active;
        return { total, active, expired };
    }, [keys]);

    return (
        <div className="container max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-8 animate-in fade-in duration-500">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b pb-6">
                <div>
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-2 flex items-center gap-3">
                        <Shield className="h-8 w-8 text-indigo-600" />
                        API Access Control
                    </h1>
                    <p className="text-lg text-muted-foreground max-w-2xl">
                        Manage programmatic access to your platform. Create secure API keys for bots, mobile apps, and third-party integrations.
                    </p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <Button variant="outline" onClick={fetchKeys} disabled={isLoading} className="h-10 border-slate-300">
                        <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
                        Sync
                    </Button>
                    <Dialog open={isCreateDialogOpen} onOpenChange={(open) => {
                        setIsCreateDialogOpen(open);
                        if (!open) setNewKey(null);
                    }}>
                        <DialogTrigger asChild>
                            <Button className="h-10 bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-all flex-1 md:flex-none">
                                <Plus className="mr-2 h-4 w-4" />
                                Generate New Key
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[550px]">
                            <DialogHeader>
                                <DialogTitle className="flex items-center gap-2 text-xl">
                                    <Key className="h-5 w-5 text-indigo-600" />
                                    Generate API Key
                                </DialogTitle>
                                <DialogDescription>
                                    Create a secure credential for a new application or integration.
                                </DialogDescription>
                            </DialogHeader>

                            <Separator className="my-2" />

                            {!newKey ? (
                                <div className="space-y-6 py-4">
                                    <div className="space-y-3">
                                        <Label htmlFor="name" className="text-sm font-semibold text-slate-700">Friendly Name</Label>
                                        <div className="relative">
                                            <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                            <Input
                                                id="name"
                                                placeholder="e.g. Production Mobile App"
                                                value={createName}
                                                onChange={(e) => setCreateName(e.target.value)}
                                                className="pl-9 h-11 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500"
                                            />
                                        </div>
                                        <p className="text-xs text-muted-foreground">Used to identify this key in logs and the dashboard.</p>
                                    </div>

                                    <div className="space-y-3">
                                        <Label htmlFor="expires" className="text-sm font-semibold text-slate-700">Expiration Period</Label>
                                        <Select value={expiresIn} onValueChange={setExpiresIn}>
                                            <SelectTrigger id="expires" className="h-11 border-slate-300">
                                                <SelectValue placeholder="Select expiration" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="never">Never expires (Development)</SelectItem>
                                                <SelectItem value="2592000">30 days (Recommended)</SelectItem>
                                                <SelectItem value="7776000">90 days</SelectItem>
                                                <SelectItem value="31536000">1 year (Long-term)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                        <div className="bg-amber-50 border border-amber-100 rounded-md p-3 flex gap-3 items-start">
                                            <Clock className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                                            <div className="text-xs text-amber-800">
                                                <span className="font-semibold block mb-0.5">Security Notice</span>
                                                Keys with no expiration pose a higher security risk. Consider rotating keys periodically.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-6 py-4 animate-in slide-in-from-bottom-4 duration-500">
                                    <div className="rounded-lg bg-emerald-50 border border-emerald-100 p-4 flex items-start gap-4 shadow-sm">
                                        <div className="p-2 bg-emerald-100 rounded-full shrink-0">
                                            <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                                        </div>
                                        <div className="space-y-2 pt-1">
                                            <h4 className="font-bold text-emerald-900 text-lg">API Key Created!</h4>
                                            <p className="text-sm text-emerald-800">
                                                Please calculate and store this key securely. Usually in your environment variables.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between">
                                            <span>Your Client Secret</span>
                                            <span className="text-indigo-600">Visible once only</span>
                                        </Label>
                                        <div className="flex items-center gap-2 group relative">
                                            <code className="flex-1 bg-slate-900 text-emerald-400 p-4 rounded-lg border border-slate-800 font-mono text-sm break-all shadow-inner relative overflow-hidden selection:bg-emerald-900 selection:text-white">
                                                {newKey}
                                            </code>
                                            <Button
                                                size="icon"
                                                variant="outline"
                                                className="h-12 w-12 shrink-0 bg-white hover:bg-slate-50 border-slate-200 shadow-sm transition-all active:scale-95"
                                                onClick={() => copyToClipboard(newKey)}
                                            >
                                                <Copy className="h-5 w-5 text-slate-600" />
                                            </Button>
                                        </div>
                                    </div>

                                    <Alert variant="destructive" className="bg-rose-50 border-rose-100 text-rose-900">
                                        <AlertCircle className="h-4 w-4" />
                                        <AlertTitle className="font-semibold">Save this key now</AlertTitle>
                                        <AlertDescription className="text-rose-800">
                                            We cannot show this key again. If you lose it, you will need to revoke it and generate a new one.
                                        </AlertDescription>
                                    </Alert>
                                </div>
                            )}

                            <DialogFooter className="gap-2 sm:gap-0 pt-2">
                                {!newKey ? (
                                    <>
                                        <Button variant="ghost" onClick={() => setIsCreateDialogOpen(false)} disabled={isCreatingKey}>Cancel</Button>
                                        <Button onClick={handleCreateKey} disabled={isCreatingKey} className="min-w-[140px] bg-indigo-600 hover:bg-indigo-700">
                                            {isCreatingKey ? <>Creating...</> : <>Create API Key</>}
                                        </Button>
                                    </>
                                ) : (
                                    <Button onClick={() => setIsCreateDialogOpen(false)} className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium h-11">
                                        I have securely saved my key
                                    </Button>
                                )}
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            {/* Stats Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="shadow-sm border-slate-200 bg-white hover:shadow-md transition-all duration-300">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Total Credentials</CardTitle>
                        <Shield className="h-4 w-4 text-indigo-500" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <Skeleton className="h-8 w-16" />
                        ) : (
                            <>
                                <div className="text-3xl font-bold text-slate-900">{stats.total}</div>
                                <p className="text-xs text-muted-foreground mt-1">Generated across all environments</p>
                            </>
                        )}
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-slate-200 bg-white hover:shadow-md transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-emerald-100 to-transparent rounded-bl-full opacity-50"></div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Active & Valid</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <Skeleton className="h-8 w-16" />
                        ) : (
                            <>
                                <div className="text-3xl font-bold text-emerald-600">{stats.active}</div>
                                <p className="text-xs text-muted-foreground mt-1">Currently usable keys</p>
                            </>
                        )}
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-slate-200 bg-white hover:shadow-md transition-all duration-300">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium text-slate-500">Expired / Revoked</CardTitle>
                        <AlertCircle className="h-4 w-4 text-rose-500" />
                    </CardHeader>
                    <CardContent>
                        {isLoading ? (
                            <Skeleton className="h-8 w-16" />
                        ) : (
                            <>
                                <div className="text-3xl font-bold text-slate-900">{stats.expired}</div>
                                <p className="text-xs text-muted-foreground mt-1">Keys that are no longer valid</p>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Main Content Area */}
            <div className="space-y-4">
                <Tabs defaultValue="all" className="w-full">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                        <TabsList className="bg-slate-100 p-1 rounded-lg">
                            <TabsTrigger value="all" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">All Keys</TabsTrigger>
                            <TabsTrigger value="active" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Active Only</TabsTrigger>
                            <TabsTrigger value="expired" className="data-[state=active]:bg-white data-[state=active]:shadow-sm">Expired</TabsTrigger>
                        </TabsList>

                        <div className="relative w-full sm:w-72">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                            <Input
                                placeholder="Search keys..."
                                className="pl-9 bg-white border-slate-200 focus:border-indigo-500"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <TabsContent value="all" className="mt-0">
                        <KeysTable keys={filteredKeys} isLoading={isLoading} onDelete={handleDeleteKey} />
                    </TabsContent>
                    <TabsContent value="active" className="mt-0">
                        <KeysTable keys={filteredKeys.filter(k => !k.expiresAt || new Date(k.expiresAt) > new Date())} isLoading={isLoading} onDelete={handleDeleteKey} />
                    </TabsContent>
                    <TabsContent value="expired" className="mt-0">
                        <KeysTable keys={filteredKeys.filter(k => k.expiresAt && new Date(k.expiresAt) < new Date())} isLoading={isLoading} onDelete={handleDeleteKey} />
                    </TabsContent>
                </Tabs>
            </div>

            {/* Documentation Helper */}
            <Card className="bg-slate-50 border-slate-200">
                <CardContent className="p-6 flex flex-col md:flex-row gap-6 items-start">
                    <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm shrink-0">
                        <Terminal className="h-6 w-6 text-slate-700" />
                    </div>
                    <div className="flex-1 space-y-2">
                        <h3 className="text-base font-bold text-slate-900">Developer Quickstart</h3>
                        <p className="text-sm text-slate-600 mb-4">
                            To authenticate requests, include your API key in the <code>x-bot-api-key</code> header.
                        </p>

                        <div className="relative group">
                            <div className="bg-slate-900 rounded-lg p-4 pr-12 font-mono text-xs text-slate-300 overflow-x-auto border border-slate-800 shadow-inner">
                                <span className="text-purple-400">curl</span> -X GET \<br />
                                &nbsp;&nbsp;<span className="text-green-400">&quot;{typeof window !== 'undefined' ? window.location.origin : 'https://api.example.com'}/api/bot/products&quot;</span> \<br />
                                &nbsp;&nbsp;-H <span className="text-amber-300">&quot;x-bot-api-key: YOUR_API_KEY_HERE&quot;</span>
                            </div>
                            <Button
                                size="sm"
                                variant="ghost"
                                className="absolute right-2 top-2 text-slate-400 hover:text-white hover:bg-slate-800 h-8 w-8 p-0"
                                onClick={() => copyToClipboard(`curl -X GET "${typeof window !== 'undefined' ? window.location.origin : 'https://api.example.com'}/api/bot/products" -H "x-bot-api-key: YOUR_API_KEY_HERE"`)}
                            >
                                <Copy className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

function KeysTable({ keys, isLoading, onDelete }: { keys: ApiKey[], isLoading: boolean, onDelete: (id: string) => void }) {
    if (isLoading) {
        return (
            <Card className="border shadow-sm">
                <CardContent className="p-0">
                    <div className="space-y-4 p-6">
                        <div className="flex items-center space-x-4">
                            <Skeleton className="h-12 w-12 rounded-full" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-[250px]" />
                                <Skeleton className="h-4 w-[200px]" />
                            </div>
                        </div>
                        <Skeleton className="h-20 w-full" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                </CardContent>
            </Card>
        );
    }

    if (keys.length === 0) {
        return (
            <Card className="border shadow-sm">
                <CardContent className="p-0">
                    <div className="flex flex-col items-center justify-center py-16 text-center px-4">
                        <div className="bg-slate-50 p-4 rounded-full mb-4">
                            <Search className="h-8 w-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-1">No API keys found</h3>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">
                            There are no API keys matching your criteria. Try adjusting your filters or create a new key.
                        </p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="border shadow-sm overflow-hidden bg-white">
            <CardContent className="p-0">
                <Table>
                    <TableHeader className="bg-slate-50/80 border-b">
                        <TableRow>
                            <TableHead className="w-[30%] pl-6 py-4 font-semibold text-slate-700">Name / Description</TableHead>
                            <TableHead className="w-[15%] py-4 font-semibold text-slate-700">Prefix</TableHead>
                            <TableHead className="w-[15%] py-4 font-semibold text-slate-700">Status</TableHead>
                            <TableHead className="w-[15%] py-4 font-semibold text-slate-700">Created</TableHead>
                            <TableHead className="w-[15%] py-4 font-semibold text-slate-700">Expires</TableHead>
                            <TableHead className="w-[10%] py-4 font-semibold text-slate-700 text-right pr-6">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {keys.map((key) => {
                            const isExpired = key.expiresAt && new Date(key.expiresAt) < new Date();
                            return (
                                <TableRow key={key.id} className="group hover:bg-slate-50/50 transition-colors">
                                    <TableCell className="pl-6 py-4">
                                        <div className="flex items-start gap-3">
                                            <div className={`mt-1 h-2 w-2 rounded-full ${isExpired ? 'bg-slate-300' : 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]'}`}></div>
                                            <div>
                                                <div className="font-semibold text-slate-900">{key.name || 'Unnamed Key'}</div>
                                                <div className="text-xs text-muted-foreground font-mono mt-1 text-ellipsis overflow-hidden max-w-[200px] bg-slate-100 px-1.5 py-0.5 rounded inline-block">
                                                    ID: {key.id.substring(0, 12)}...
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        <Badge variant="outline" className="font-mono text-xs bg-white text-slate-600 border-slate-200 px-2 py-1">
                                            {key.prefix ? `${key.prefix}••••` : 'N/A'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="py-4">
                                        {isExpired ? (
                                            <Badge variant="secondary" className="bg-slate-100 text-slate-500 hover:bg-slate-200 border-slate-200">
                                                Expired
                                            </Badge>
                                        ) : (
                                            <Badge className="bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border-emerald-200 border shadow-none font-medium">
                                                Active
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="py-4 text-sm text-slate-600">
                                        <div className="flex flex-col">
                                            <span>{formatDate(new Date(key.createdAt))}</span>
                                            <span className="text-xs text-muted-foreground">Original creation</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="py-4 text-sm">
                                        {key.expiresAt ? (
                                            <div className={`flex items-center gap-1.5 ${isExpired ? 'text-rose-600 font-medium' : 'text-slate-600'}`}>
                                                <Calendar className="h-3.5 w-3.5" />
                                                {formatDate(new Date(key.expiresAt))}
                                            </div>
                                        ) : (
                                            <span className="text-xs font-medium text-slate-400 flex items-center gap-1.5 bg-slate-50 px-2 py-1 rounded w-fit">
                                                <Shield className="h-3 w-3" />
                                                Never expires
                                            </span>
                                        )}
                                    </TableCell>
                                    <TableCell className="py-4 text-right pr-6">
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-9 w-9 text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all opacity-60 group-hover:opacity-100"
                                            onClick={() => onDelete(key.id)}
                                            title="Revoke Key"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
