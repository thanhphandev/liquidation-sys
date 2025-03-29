'use client'

import React, { useState, useRef } from 'react';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "react-hot-toast";
import { 
    ClipboardCopy, 
    Share2, 
    MessageCircleHeart,
    QrCode,
    Download
} from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { QRCodeSVG } from "qrcode.react";
import { 
    FacebookIcon, 
    TwitterIcon, 
    LinkedinIcon 
} from 'lucide-react';

interface ReferralCardProps {
    referralCode: string;
    programName?: string;
    rewardDescription?: string;
}

const ReferralCard = ({
    referralCode,
    programName = "Referral Program",
    rewardDescription = "Earn rewards for every successful referral!"
} : ReferralCardProps) => {
    const [showShareModal, setShowShareModal] = useState(false);
    const [showQRCodeModal, setShowQRCodeModal] = useState(false);
    const qrRef = useRef<SVGSVGElement | null>(null);
    const referralLink = `${process.env.NEXT_PUBLIC_APP_URL}/?ref=${referralCode}`;

    const copyToClipboard = (text: string, successMessage: string) => {
        navigator.clipboard.writeText(text);
        toast.success(successMessage, {
            style: {
                background: '#4a90e2',
                color: 'white',
            },
            iconTheme: {
                primary: 'white',
                secondary: '#4a90e2',
            },
        });
    };

    const socialShareLinks = {
        facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`,
        twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`Check out this referral code: ${referralCode}`)}&url=${encodeURIComponent(referralLink)}`,
        linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(referralLink)}`
    };

    const handleSocialShare = (platform: keyof typeof socialShareLinks) => {
        window.open(socialShareLinks[platform], '_blank', 'width=600,height=400');
        setShowShareModal(false);
    };

    const downloadQRCode = () => {
        if (!qrRef.current) return;
        
        const svgData = new XMLSerializer().serializeToString(qrRef.current);
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const img = new Image();
        
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx?.drawImage(img, 0, 0);
            const pngFile = canvas.toDataURL("image/png");
            
            const downloadLink = document.createElement("a");
            downloadLink.download = "referral-qr-code.png";
            downloadLink.href = pngFile;
            downloadLink.click();
        };
        
        img.src = "data:image/svg+xml;base64," + btoa(svgData);
    };

    return (
        <>
            <Card className="w-full max-w-md mx-auto bg-white shadow-xl border-2 border-gray-100 rounded-2xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 space-y-2">
                    <div className="flex justify-between items-center">
                        <h2 className="text-xl font-bold">{programName}</h2>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => setShowQRCodeModal(true)}
                            className="text-white hover:bg-white/20 rounded-full"
                        >
                            <QrCode className="h-5 w-5" />
                        </Button>
                    </div>
                    <p className="text-sm text-blue-100">{rewardDescription}</p>
                </CardHeader>
                
                <CardContent className="p-6 space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-600 mb-2 block">Mã giới thiệu</label>
                            <div className="flex items-center space-x-2">
                                <Input
                                    value={referralCode}
                                    readOnly
                                    className="flex-grow font-mono bg-gray-50 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-300"
                                />
                                <Button
                                    size="icon"
                                    variant="outline"
                                    onClick={() => copyToClipboard(referralCode, "Referral code copied!")}
                                    className="text-blue-600 hover:bg-blue-50 border-blue-200"
                                >
                                    <ClipboardCopy className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                        
                        <div>
                            <label className="text-sm font-medium text-gray-600 mb-2 block">Liên kết</label>
                            <div className="flex items-center space-x-2">
                                <Input
                                    value={referralLink}
                                    readOnly
                                    className="flex-grow text-xs font-mono bg-gray-50 border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-300"
                                />
                                <Button
                                    size="icon"
                                    variant="outline"
                                    onClick={() => copyToClipboard(referralLink, "Referral link copied!")}
                                    className="text-indigo-600 hover:bg-indigo-50 border-indigo-200"
                                >
                                    <MessageCircleHeart className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </CardContent>
                
                <CardFooter className="p-6 pt-0">
                    <Button 
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 transition-all"
                        onClick={() => setShowShareModal(true)}
                    >
                        <Share2 className="mr-2 h-4 w-4" /> Chia sẻ ngay
                    </Button>
                </CardFooter>
            </Card>

            <Dialog open={showShareModal} onOpenChange={setShowShareModal}>
                <DialogContent className="max-w-md rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-center text-xl text-gray-800">Share Referral</DialogTitle>
                    </DialogHeader>
                    <div className="flex justify-center space-x-6 p-6">
                        <Button 
                            variant="outline" 
                            size="lg"
                            onClick={() => handleSocialShare('facebook')}
                            className="text-blue-600 hover:bg-blue-50 border-blue-200 rounded-xl"
                        >
                            <FacebookIcon className="h-6 w-6" />
                        </Button>
                        <Button 
                            variant="outline" 
                            size="lg"
                            onClick={() => handleSocialShare('twitter')}
                            className="text-sky-500 hover:bg-sky-50 border-sky-200 rounded-xl"
                        >
                            <TwitterIcon className="h-6 w-6" />
                        </Button>
                        <Button 
                            variant="outline" 
                            size="lg"
                            onClick={() => handleSocialShare('linkedin')}
                            className="text-blue-700 hover:bg-blue-50 border-blue-200 rounded-xl"
                        >
                            <LinkedinIcon className="h-6 w-6" />
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={showQRCodeModal} onOpenChange={setShowQRCodeModal}>
                <DialogContent className="max-w-md rounded-2xl">
                    <DialogHeader>
                        <DialogTitle className="text-center text-xl text-gray-800">Referral QR Code</DialogTitle>
                    </DialogHeader>
                    <div className="flex flex-col items-center space-y-6 p-6">
                        <div className="p-4 bg-white rounded-xl shadow-lg border border-gray-100">
                            <QRCodeSVG 
                                value={referralLink} 
                                size={250} 
                                fgColor="#4f46e5"
                                bgColor="#ffffff"
                                level="H"
                                ref={qrRef}
                                className="rounded-lg"
                            />
                        </div>
                        <p className="text-sm text-gray-600 text-center">
                            Scan the QR code to access your referral link or download and share it with friends.
                        </p>
                        <Button 
                            onClick={downloadQRCode}
                            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:opacity-90"
                        >
                            <Download className="mr-2 h-4 w-4" /> Download QR Code
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>
        </>
    );
};

export default ReferralCard;