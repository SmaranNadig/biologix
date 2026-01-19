import { Upload, FileText, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface FileUploadProps {
    onUploadSuccess: () => void;
}

export function FileUploadZone({ onUploadSuccess }: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    };

    const handleFileSelect = (file: File) => {
        if (!file.name.endsWith('.csv')) {
            toast.error('Please select a CSV file');
            return;
        }
        setSelectedFile(file);
    };

    const handleBrowseClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            handleFileSelect(files[0]);
        }
    };

    const handleRemoveFile = () => {
        setSelectedFile(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleUpload = async () => {
        if (!selectedFile) return;

        const formData = new FormData();
        formData.append('file', selectedFile);

        try {
            const response = await fetch('http://localhost:8000/analytics/upload', {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const error = await response.json();
                throw new Error(error.detail || 'Upload failed');
            }

            const result = await response.json();
            toast.success(`File uploaded! ${result.records} incidents loaded.`);
            setSelectedFile(null);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
            onUploadSuccess();
        } catch (error) {
            toast.error(error instanceof Error ? error.message : 'Upload failed');
        }
    };

    return (
        <div className="w-full">
            <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                onChange={handleFileInputChange}
                className="hidden"
            />

            {!selectedFile ? (
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={handleBrowseClick}
                    className={`
            relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
            transition-all duration-200 ease-in-out
            ${isDragging
                            ? 'border-primary bg-primary/10 scale-[1.02]'
                            : 'border-muted-foreground/30 hover:border-primary/50 hover:bg-muted/20'
                        }
          `}
                >
                    <Upload className={`w-16 h-16 mx-auto mb-4 ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                    <h3 className="text-xl font-semibold mb-2">Upload Your Incident Data</h3>
                    <p className="text-muted-foreground mb-4">
                        Drag and drop your CSV file here, or click to browse
                    </p>
                    <div className="text-sm text-muted-foreground space-y-1">
                        <p>Required columns: Incident_Text, Severity, Root_Cause, PPE_Compliance, BSL_Level, Date_Reported</p>
                        <p className="text-xs">File must be in CSV format</p>
                    </div>
                </div>
            ) : (
                <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <FileText className="w-8 h-8 text-primary" />
                            <div>
                                <p className="font-semibold">{selectedFile.name}</p>
                                <p className="text-sm text-muted-foreground">
                                    {(selectedFile.size / 1024).toFixed(2)} KB
                                </p>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={handleRemoveFile}
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>

                    <div className="flex gap-2">
                        <Button onClick={handleUpload} className="flex-1">
                            <CheckCircle2 className="w-4 h-4 mr-2" />
                            Upload & Analyze
                        </Button>
                        <Button variant="outline" onClick={handleRemoveFile}>
                            Cancel
                        </Button>
                    </div>
                </div>
            )}

            <div className="mt-4 p-4 bg-status-info/10 border border-status-info/20 rounded-lg">
                <div className="flex gap-2">
                    <AlertCircle className="w-5 h-5 text-status-info flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-muted-foreground">
                        <p className="font-medium text-foreground mb-1">Data Privacy</p>
                        <p>Your uploaded data is procesed locally and temporarily stored on the server. It will be cleared when you close the session or manually switch back to training data.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
