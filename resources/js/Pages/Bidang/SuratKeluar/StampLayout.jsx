import React, { useState, useRef, useEffect } from 'react';
import AdminLayout from "../../Layouts/AdminLayout";
import { Head, Link, useForm } from "@inertiajs/react";
import { Move, Save, ArrowLeft, RefreshCw } from "lucide-react";

export default function StampLayout({ auth, surat }) {
    const { data, setData, put, processing, errors } = useForm({
        stamp_positions: surat.stamp_positions || {
            tte: { page: 1, x_percent: 55, y_percent: 75, width_percent: 35, height_percent: 12 }
        }
    });

    const [activeElement, setActiveElement] = useState(null);
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [elementStart, setElementStart] = useState({ x: 0, y: 0 });
    const [currentPage, setCurrentPage] = useState(1);
    const containerRef = useRef(null);
    const canvasRef = useRef(null);
    const [pdfDoc, setPdfDoc] = useState(null);
    const [loadingPdf, setLoadingPdf] = useState(true);
    const [aspectRatio, setAspectRatio] = useState(1.414); // default A4

    // Load PDF.js dynamically from CDN
    useEffect(() => {
        const loadPdfDoc = async () => {
            if (!window.pdfjsLib) return;
            try {
                setLoadingPdf(true);
                const loadingTask = window.pdfjsLib.getDocument(`/storage/${surat.file_surat_upload}`);
                const pdf = await loadingTask.promise;
                setPdfDoc(pdf);
                setLoadingPdf(false);
            } catch (error) {
                console.error("Error loading PDF:", error);
                setLoadingPdf(false);
            }
        };

        if (window.pdfjsLib) {
            loadPdfDoc();
        } else {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.min.js';
            script.onload = () => {
                window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
                loadPdfDoc();
            };
            document.body.appendChild(script);
        }
    }, [surat.file_surat_upload]);

    // Render current page on canvas
    useEffect(() => {
        const renderPage = async () => {
            if (!pdfDoc) return;
            try {
                const page = await pdfDoc.getPage(currentPage);
                const canvas = canvasRef.current;
                if (!canvas) return;

                const context = canvas.getContext('2d');
                
                // Get original viewport to determine aspect ratio
                const originalViewport = page.getViewport({ scale: 1 });
                setAspectRatio(originalViewport.height / originalViewport.width);

                // Target width of preview container
                const containerWidth = containerRef.current ? containerRef.current.clientWidth : 650;
                const scale = containerWidth / originalViewport.width;
                const viewport = page.getViewport({ scale: scale });

                canvas.width = viewport.width;
                canvas.height = viewport.height;

                const renderContext = {
                    canvasContext: context,
                    viewport: viewport
                };
                await page.render(renderContext).promise;
            } catch (error) {
                console.error("Error rendering PDF page:", error);
            }
        };

        renderPage();
    }, [pdfDoc, currentPage]);

    const handleMouseDown = (e, elementKey) => {
        e.preventDefault();
        setActiveElement(elementKey);
        setDragStart({ x: e.clientX, y: e.clientY });
        setElementStart({
            x: data.stamp_positions[elementKey].x_percent,
            y: data.stamp_positions[elementKey].y_percent
        });
    };

    const handleMouseMove = (e) => {
        if (!activeElement) return;
        const containerRect = containerRef.current.getBoundingClientRect();
        
        const deltaX = e.clientX - dragStart.x;
        const deltaY = e.clientY - dragStart.y;

        const percentDeltaX = (deltaX / containerRect.width) * 100;
        const percentDeltaY = (deltaY / containerRect.height) * 100;

        let newX = Math.max(0, Math.min(100 - data.stamp_positions[activeElement].width_percent, elementStart.x + percentDeltaX));
        let newY = Math.max(0, Math.min(100 - data.stamp_positions[activeElement].height_percent, elementStart.y + percentDeltaY));

        setData("stamp_positions", {
            ...data.stamp_positions,
            [activeElement]: {
                ...data.stamp_positions[activeElement],
                x_percent: parseFloat(newX.toFixed(1)),
                y_percent: parseFloat(newY.toFixed(1))
            }
        });
    };

    const handleMouseUp = () => {
        setActiveElement(null);
    };

    const updatePositionValue = (elementKey, field, value) => {
        const numericVal = parseFloat(value) || 0;
        setData("stamp_positions", {
            ...data.stamp_positions,
            [elementKey]: {
                ...data.stamp_positions[elementKey],
                [field]: numericVal
            }
        });
    };

    const submit = (e) => {
        e.preventDefault();
        put(route('surat-keluar-bidang.stamp-layout.update', surat.id));
    };

    return (
        <AdminLayout auth={auth}>
            <Head title="Atur Posisi Stamp TTE" />

            <div className="p-6 max-w-7xl mx-auto">
                <div className="flex items-center justify-between gap-4 mb-6">
                    <div>
                        <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                            <Link href={route('surat-keluar-bidang.upload.edit', surat.id)} className="hover:text-gray-700 flex items-center gap-1">
                                <ArrowLeft size={14} /> Kembali ke Edit Upload
                            </Link>
                        </div>
                        <h1 className="text-2xl font-bold text-gray-800">Atur Posisi TTE & QR Code</h1>
                        <p className="text-gray-500 text-sm">Geser kotak ke area tanda tangan di dokumen Anda.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* PDF PREVIEW PANEL */}
                    <div className="lg:col-span-3 flex flex-col items-center bg-gray-900/5 p-6 rounded-2xl border border-gray-100 min-h-[600px] justify-start relative">
                        {/* Page Selector */}
                        <div className="flex items-center gap-4 mb-4 bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100 z-10">
                            <button
                                type="button"
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage <= 1}
                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-200 disabled:opacity-50 transition"
                            >
                                Sebelumnya
                            </button>
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-gray-500">Halaman:</span>
                                <input 
                                    type="number" 
                                    min="1" 
                                    max={pdfDoc ? pdfDoc.numPages : 99}
                                    value={currentPage} 
                                    onChange={(e) => setCurrentPage(Math.max(1, Math.min(pdfDoc ? pdfDoc.numPages : 99, parseInt(e.target.value) || 1)))}
                                    className="w-12 text-center py-0.5 text-xs border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 animate-none [-moz-appearance:_textfield] [&::-webkit-outer-spin-button]:margin-0 [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:margin-0 [&::-webkit-inner-spin-button]:appearance-none"
                                />
                                {pdfDoc && <span className="text-xs text-gray-400">dari {pdfDoc.numPages}</span>}
                            </div>
                            <button
                                type="button"
                                onClick={() => setCurrentPage(prev => Math.min(pdfDoc ? pdfDoc.numPages : 99, prev + 1))}
                                disabled={pdfDoc ? currentPage >= pdfDoc.numPages : false}
                                className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold hover:bg-gray-200 disabled:opacity-50 transition"
                            >
                                Selanjutnya
                            </button>
                        </div>

                        {/* Interactive Drag & Drop Box */}
                        <div 
                            ref={containerRef}
                            onMouseMove={handleMouseMove}
                            onMouseUp={handleMouseUp}
                            onMouseLeave={handleMouseUp}
                            style={{ aspectRatio: `1 / ${aspectRatio}` }}
                            className="relative w-full max-w-[650px] bg-white shadow-2xl border border-gray-200 rounded-lg overflow-hidden select-none"
                        >
                            {loadingPdf ? (
                                <div className="absolute inset-0 flex items-center justify-center bg-white z-30">
                                    <div className="flex flex-col items-center gap-3">
                                        <RefreshCw className="animate-spin text-indigo-600" size={24} />
                                        <span className="text-sm font-semibold text-gray-500">Memuat berkas PDF...</span>
                                    </div>
                                </div>
                            ) : null}

                            {/* PDF Render Canvas */}
                            <canvas 
                                ref={canvasRef} 
                                className="absolute inset-0 w-full h-full object-contain pointer-events-none select-none z-10" 
                            />

                            {/* Transparent Drag Overlay */}
                            <div className="absolute inset-0 z-20 bg-transparent cursor-default">
                                
                                {/* 2. Kotak TTE Box */}
                                {data.stamp_positions.tte.page === currentPage && (
                                    <div 
                                        onMouseDown={(e) => handleMouseDown(e, 'tte')}
                                        style={{
                                            left: `${data.stamp_positions.tte.x_percent}%`,
                                            top: `${data.stamp_positions.tte.y_percent}%`,
                                            width: `${data.stamp_positions.tte.width_percent}%`,
                                            height: `${data.stamp_positions.tte.height_percent}%`
                                        }}
                                        className={`absolute flex flex-col justify-between p-2 rounded border bg-purple-500/25 border-purple-500 text-purple-700 text-[9px] font-bold shadow-lg transition-colors ${activeElement === 'tte' ? 'bg-purple-500/40' : ''}`}
                                    >
                                        <div className="flex justify-between items-start">
                                            <span className="leading-tight">KOTAK TANDA TANGAN (TTE)</span>
                                            <Move size={12} className="cursor-move shrink-0" />
                                        </div>
                                        <span className="text-[7px] font-mono leading-none truncate block">Pimpinan</span>
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>

                    {/* CONTROLS PANEL */}
                    <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col h-fit">
                        <h2 className="font-bold text-gray-800 text-lg mb-4">Pengaturan Posisi</h2>
                        
                        <form onSubmit={submit} className="space-y-6">
                            {/* Element: TTE Box */}
                            <div className="pb-4">
                                <h3 className="font-semibold text-sm text-purple-600 mb-2 flex items-center gap-1">
                                    <span className="w-2.5 h-2.5 bg-purple-500 rounded-full"></span> Kotak TTE
                                </h3>
                                <div className="grid grid-cols-2 gap-2 text-xs">
                                    <div>
                                        <label className="block text-gray-500 mb-1">Halaman</label>
                                        <input type="number" min="1" value={data.stamp_positions.tte.page} onChange={(e) => updatePositionValue('tte', 'page', e.target.value)} className="w-full px-2 py-1 border rounded-lg" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-500 mb-1">X (%)</label>
                                        <input type="number" step="0.1" value={data.stamp_positions.tte.x_percent} onChange={(e) => updatePositionValue('tte', 'x_percent', e.target.value)} className="w-full px-2 py-1 border rounded-lg" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-500 mb-1">Y (%)</label>
                                        <input type="number" step="0.1" value={data.stamp_positions.tte.y_percent} onChange={(e) => updatePositionValue('tte', 'y_percent', e.target.value)} className="w-full px-2 py-1 border rounded-lg" />
                                    </div>
                                    <div>
                                        <label className="block text-gray-500 mb-1">Lebar (%)</label>
                                        <input type="number" step="0.1" value={data.stamp_positions.tte.width_percent} onChange={(e) => updatePositionValue('tte', 'width_percent', e.target.value)} className="w-full px-2 py-1 border rounded-lg" />
                                    </div>
                                </div>
                            </div>

                            <button 
                                type="submit" 
                                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition shadow-sm"
                                disabled={processing}
                            >
                                <Save size={16} />
                                {processing ? 'Menyimpan...' : 'Simpan Posisi'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
