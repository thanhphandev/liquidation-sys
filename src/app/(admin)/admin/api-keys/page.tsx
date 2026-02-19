'use client';

import React, { useState, useCallback, useEffect } from 'react';
import { authClient } from '@/lib/auth-client';
import toast from 'react-hot-toast';
import {
    Trash2, Copy, Plus, Key, Calendar, Shield,
    CheckCircle2, Clock, Globe, Loader2,
    Terminal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Dialog, DialogContent, DialogDescription,
    DialogFooter, DialogHeader, DialogTitle
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatDate } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';

// ─── Types ────────────────────────────────────────────────────
interface ApiKey {
    id: string;
    name: string | null;
    prefix: string | null;
    createdAt: Date;
    expiresAt: Date | null;
}

// ─── Create Key Dialog ───────────────────────────────────────
function CreateKeyDialog({
    open, onOpenChange, onCreated,
}: {
    open: boolean;
    onOpenChange: (v: boolean) => void;
    onCreated: () => void;
}) {
    const [name, setName] = useState('');
    const [expiresIn, setExpiresIn] = useState('never');
    const [newKey, setNewKey] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const reset = () => { setName(''); setExpiresIn('never'); setNewKey(null); };

    const handleCreate = async () => {
        if (!name.trim()) { toast.error('Vui lòng nhập tên cho API key'); return; }
        setLoading(true);
        try {
            const exp = expiresIn === 'never' ? undefined : parseInt(expiresIn, 10);
            const { data, error } = await authClient.apiKey.create({ name, expiresIn: exp });
            if (error) { toast.error(error.message || 'Tạo key thất bại'); return; }
            setNewKey(data.key);
            onCreated();
        } catch { toast.error('Đã xảy ra lỗi'); }
        finally { setLoading(false); }
    };

    const copy = (text: string) => {
        navigator.clipboard.writeText(text);
        toast.success('Đã sao chép vào clipboard');
    };

    return (
        <Dialog open={open} onOpenChange={(v) => { onOpenChange(v); if (!v) reset(); }}>
            <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden border-border/50 shadow-2xl">
                <div className="p-6">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2.5 text-xl font-semibold tracking-tight">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                                <Key className="h-4 w-4 text-primary" />
                            </div>
                            Tạo API Key mới
                        </DialogTitle>
                        <DialogDescription className="pt-1.5 text-sm">
                            Tạo khóa bí mật để xác thực các dịch vụ, bot hoặc ứng dụng bên ngoài của bạn.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="py-6">
                        {!newKey ? (
                            <div className="space-y-5">
                                <div className="space-y-2.5">
                                    <Label htmlFor="key-name" className="text-sm font-medium">Tên mô tả</Label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="key-name"
                                            placeholder="VD: Telegram Bot Production"
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            className="pl-9 h-10 transition-shadow focus-visible:ring-1"
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2.5">
                                    <Label htmlFor="key-exp" className="text-sm font-medium">Thời hạn hiệu lực</Label>
                                    <Select value={expiresIn} onValueChange={setExpiresIn}>
                                        <SelectTrigger id="key-exp" className="h-10 transition-shadow focus-visible:ring-1">
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="never">Không giới hạn</SelectItem>
                                            <SelectItem value="2592000">30 ngày (Khuyến nghị)</SelectItem>
                                            <SelectItem value="7776000">90 ngày</SelectItem>
                                            <SelectItem value="31536000">1 năm</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <p className="text-[13px] text-muted-foreground flex items-center gap-1.5 mt-1">
                                        <Clock className="h-3.5 w-3.5" />
                                        Khuyến nghị thay đổi định kỳ để đảm bảo bảo mật.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                <Alert className="bg-emerald-50/50 text-emerald-900 border-emerald-200">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                                    <AlertTitle className="font-semibold text-emerald-800">Tạo thành công!</AlertTitle>
                                    <AlertDescription className="text-emerald-700 text-xs mt-1">
                                        Key này chỉ được hiển thị <strong>một lần duy nhất</strong>. Hãy sao chép và lưu trữ an toàn ngay bây giờ.
                                    </AlertDescription>
                                </Alert>

                                <div className="space-y-2">
                                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                                        Secret Key của bạn
                                    </Label>
                                    <div className="flex items-center gap-2">
                                        <code className="flex-1 bg-zinc-950 text-emerald-400 p-3 rounded-md border border-zinc-800 font-mono text-[13px] tracking-tight break-all shadow-inner selection:bg-emerald-900 selection:text-emerald-100">
                                            {newKey}
                                        </code>
                                        <Button
                                            size="icon"
                                            variant="outline"
                                            className="h-[46px] w-[46px] shrink-0 hover:bg-zinc-100 transition-colors"
                                            onClick={() => copy(newKey)}
                                        >
                                            <Copy className="h-4 w-4 text-zinc-600" />
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <DialogFooter className="gap-2 sm:gap-0 border-t pt-4">
                        {!newKey ? (
                            <>
                                <Button variant="ghost" onClick={() => onOpenChange(false)} disabled={loading} className="text-muted-foreground">
                                    Hủy
                                </Button>
                                <Button onClick={handleCreate} disabled={loading} className="min-w-[120px] bg-primary text-primary-foreground">
                                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Tạo Secret Key'}
                                </Button>
                            </>
                        ) : (
                            <Button onClick={() => onOpenChange(false)} className="w-full bg-zinc-900 hover:bg-zinc-800 text-white h-10">
                                Tôi đã lưu Key an toàn
                            </Button>
                        )}
                    </DialogFooter>
                </div>
            </DialogContent>
        </Dialog>
    );
}

// ─── Key Row ─────────────────────────────────────────────────
function KeyRow({ item, onDelete }: { item: ApiKey; onDelete: (id: string) => void }) {
    const isExpired = item.expiresAt && new Date(item.expiresAt) < new Date();
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        if (!confirm('Bạn có chắc chắn muốn thu hồi key này? Mọi ứng dụng đang sử dụng nó sẽ mất quyền truy cập ngay lập tức.')) return;
        setDeleting(true);
        await onDelete(item.id);
        setDeleting(false);
    };

    return (
        <div className="group flex items-center justify-between gap-4 px-6 py-4 border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
            {/* Info Section */}
            <div className="flex flex-col gap-1 min-w-0">
                <div className="flex items-center gap-2.5">
                    <span className="font-medium text-sm text-foreground truncate">{item.name || 'Chưa đặt tên'}</span>
                    {isExpired ? (
                        <Badge variant="secondary" className="text-[10px] px-2 py-0 h-5 bg-muted text-muted-foreground font-medium rounded-sm">Hết hạn</Badge>
                    ) : (
                        <Badge variant="outline" className="text-[10px] px-2 py-0 h-5 bg-emerald-50 text-emerald-700 border-emerald-200 font-medium rounded-sm">Hoạt động</Badge>
                    )}
                </div>
                <div className="flex items-center gap-2 text-[13px] text-muted-foreground font-mono">
                    {item.prefix ? `${item.prefix}••••••••••••` : '••••••••••••••••'}
                </div>
            </div>

            {/* Meta & Actions */}
            <div className="flex items-center gap-6">
                <div className="hidden md:flex flex-col items-end gap-1 text-[13px]">
                    <span className="text-muted-foreground">
                        Tạo ngày {formatDate(new Date(item.createdAt))}
                    </span>
                    {item.expiresAt ? (
                        <span className={`flex items-center gap-1.5 ${isExpired ? 'text-destructive font-medium' : 'text-muted-foreground'}`}>
                            <Calendar className="h-3.5 w-3.5" />
                            {isExpired ? 'Đã hết hạn' : `Hết hạn ${formatDate(new Date(item.expiresAt))}`}
                        </span>
                    ) : (
                        <span className="flex items-center gap-1.5 text-muted-foreground">
                            <Shield className="h-3.5 w-3.5" /> Không bao giờ hết hạn
                        </span>
                    )}
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    onClick={handleDelete}
                    disabled={deleting}
                    title="Thu hồi key"
                >
                    {deleting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                </Button>
            </div>
        </div>
    );
}

// ─── Loading Skeleton ────────────────────────────────────────
function KeysSkeleton() {
    return (
        <div className="divide-y divide-border/50">
            {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between px-6 py-4">
                    <div className="space-y-2">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-48" />
                    </div>
                    <div className="hidden md:flex flex-col items-end space-y-2">
                        <Skeleton className="h-3 w-24" />
                        <Skeleton className="h-3 w-32" />
                    </div>
                </div>
            ))}
        </div>
    );
}

// ─── Empty State ─────────────────────────────────────────────
function EmptyState({ onCreate }: { onCreate: () => void }) {
    return (
        <div className="flex flex-col items-center justify-center py-16 text-center px-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted border border-dashed border-border mb-4">
                <Key className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-base font-semibold text-foreground mb-1.5">Chưa có API Key nào</h3>
            <p className="text-sm text-muted-foreground max-w-[260px] mb-6">
                Tạo key đầu tiên để bắt đầu kết nối với các ứng dụng bên ngoài.
            </p>
            <Button onClick={onCreate} variant="outline" className="border-dashed hover:border-solid transition-all bg-background">
                <Plus className="mr-2 h-4 w-4" /> Tạo API Key
            </Button>
        </div>
    );
}

// ─── Main Page ───────────────────────────────────────────────
export default function ApiKeysPage() {
    const [keys, setKeys] = useState<ApiKey[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [dialogOpen, setDialogOpen] = useState(false);

    const fetchKeys = useCallback(async () => {
        setIsLoading(true);
        try {
            const { data, error } = await authClient.apiKey.list();
            if (error) { toast.error(error.message || 'Tải danh sách thất bại'); return; }
            setKeys(data || []);
        } catch { toast.error('Đã xảy ra lỗi'); }
        finally { setIsLoading(false); }
    }, []);

    useEffect(() => { fetchKeys(); }, [fetchKeys]);

    const handleDelete = async (keyId: string) => {
        try {
            const { error } = await authClient.apiKey.delete({ keyId });
            if (error) { toast.error(error.message || 'Xóa thất bại'); return; }
            toast.success('Đã thu hồi API Key');
            setKeys(prev => prev.filter(k => k.id !== keyId));
        } catch { toast.error('Đã xảy ra lỗi'); }
    };

    return (
        <div className="max-w-4xl mx-auto py-10 px-4 md:px-8 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-foreground">API Keys</h1>
                    <p className="text-sm text-muted-foreground mt-1.5">
                        Quản lý các khóa bí mật để xác thực các luồng gọi API của bạn.
                    </p>
                </div>
                <Button
                    onClick={() => setDialogOpen(true)}
                    className="h-9 px-4 shadow-sm"
                >
                    <Plus className="mr-2 h-4 w-4" /> Tạo Key mới
                </Button>
            </div>

            {/* Key List Card */}
            <Card className="border-border/60 shadow-sm overflow-hidden bg-card">
                <CardContent className="p-0">
                    {isLoading ? (
                        <KeysSkeleton />
                    ) : keys.length === 0 ? (
                        <EmptyState onCreate={() => setDialogOpen(true)} />
                    ) : (
                        <div className="divide-y divide-border/50">
                            {keys.map(k => <KeyRow key={k.id} item={k} onDelete={handleDelete} />)}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Developer Guide */}
            <Card className="bg-zinc-950 border-zinc-800 shadow-none text-zinc-400">
                <CardHeader className="pb-3 border-b border-zinc-800/50">
                    <CardTitle className="text-sm font-medium text-zinc-100 flex items-center gap-2">
                        <Terminal className="h-4 w-4" />
                        Cách sử dụng API Key
                    </CardTitle>
                </CardHeader>
                <CardContent className="pt-4 text-[13px] leading-relaxed">
                    <p className="mb-3">
                        Để xác thực các request, hãy đính kèm API key của bạn vào HTTP Header. Xin lưu ý giữ bí mật tuyệt đối key này.
                    </p>
                    <div className="bg-zinc-900 rounded-md p-3 font-mono text-zinc-300 border border-zinc-800 flex items-center justify-between group">
                        <span>
                            <span className="text-zinc-500">x-bot-api-key:</span> YOUR_SECRET_KEY
                        </span>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-zinc-500 opacity-0 group-hover:opacity-100 hover:text-zinc-300 transition-opacity"
                            onClick={() => {
                                navigator.clipboard.writeText('x-bot-api-key');
                                toast.success('Đã sao chép header');
                            }}
                        >
                            <Copy className="h-3 w-3" />
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Dialogs */}
            <CreateKeyDialog
                open={dialogOpen}
                onOpenChange={setDialogOpen}
                onCreated={fetchKeys}
            />
        </div>
    );
}