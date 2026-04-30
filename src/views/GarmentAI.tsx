import React, { useState, useRef } from 'react';
import { Camera, Upload, RefreshCw, CheckCircle, AlertCircle, Clock, Tag, Droplets, Sun } from 'lucide-react';
import type { GarmentAnalysis } from '../types';

export const GarmentAI: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<GarmentAnalysis | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
      alert('Unable to access camera. Please check permissions.');
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);
        const imageData = canvas.toDataURL('image/jpeg');
        setCapturedImage(imageData);
        stopCamera();
        analyzeImage(imageData);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageData = e.target?.result as string;
        setCapturedImage(imageData);
        analyzeImage(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (imageData: string) => {
    setIsAnalyzing(true);
    setAnalysisResult(null);

    // Simulate AI analysis
    setTimeout(() => {
      const mockAnalysis: GarmentAnalysis = {
        fabricType: 'Cotton Blend',
        color: 'Blue',
        stains: ['Oil stain on collar', 'Slight discoloration on cuff'],
        careInstructions: [
          'Machine wash cold (30°C)',
          'Do not bleach',
          'Tumble dry low',
          'Iron on medium heat',
          'Do not dry clean'
        ],
        recommendedServices: [
          {
            serviceId: '1',
            serviceName: 'Regular Wash',
            price: 50,
            confidence: 85
          },
          {
            serviceId: '5',
            serviceName: 'Stain Removal',
            price: 60,
            confidence: 92
          },
          {
            serviceId: '4',
            serviceName: 'Iron & Press',
            price: 30,
            confidence: 78
          }
        ],
        imageUrl: imageData
      };
      setAnalysisResult(mockAnalysis);
      setIsAnalyzing(false);
    }, 3000);
  };

  const resetAnalysis = () => {
    setCapturedImage(null);
    setAnalysisResult(null);
    setIsAnalyzing(false);
  };

  const getCareIcon = (instruction: string) => {
    if (instruction.includes('cold')) return <Droplets className="w-4 h-4 text-blue-500" />;
    if (instruction.includes('bleach')) return <AlertCircle className="w-4 h-4 text-red-500" />;
    if (instruction.includes('dry')) return <Sun className="w-4 h-4 text-yellow-500" />;
    if (instruction.includes('iron')) return <Tag className="w-4 h-4 text-orange-500" />;
    return <CheckCircle className="w-4 h-4 text-green-500" />;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">AI Garment Scanner</h1>
        <p className="text-text-secondary">Upload or capture garment images for AI-powered analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Image Capture Section */}
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Capture Garment</h2>
          
          {!capturedImage && !isCameraActive && (
            <div className="space-y-4">
              {/* Camera Capture */}
              <button
                onClick={startCamera}
                className="w-full p-8 border-2 border-dashed border-surface-border rounded-lg hover:border-accent transition-colors group"
              >
                <Camera className="w-12 h-12 mx-auto mb-4 text-text-muted group-hover:text-accent" />
                <p className="text-text-primary font-medium">Open Camera</p>
                <p className="text-sm text-text-muted mt-1">Take a photo of the garment</p>
              </button>

              {/* File Upload */}
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full p-8 border-2 border-dashed border-surface-border rounded-lg hover:border-accent transition-colors group"
                >
                  <Upload className="w-12 h-12 mx-auto mb-4 text-text-muted group-hover:text-accent" />
                  <p className="text-text-primary font-medium">Upload Image</p>
                  <p className="text-sm text-text-muted mt-1">Choose from your device</p>
                </button>
              </div>
            </div>
          )}

          {/* Camera View */}
          {isCameraActive && (
            <div className="space-y-4">
              <div className="relative">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full rounded-lg"
                />
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-4">
                  <button
                    onClick={capturePhoto}
                    className="px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
                  >
                    Capture
                  </button>
                  <button
                    onClick={stopCamera}
                    className="px-6 py-3 bg-surface-light border border-surface-border text-text-primary rounded-lg hover:bg-surface-border transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Captured Image */}
          {capturedImage && !isAnalyzing && (
            <div className="space-y-4">
              <img
                src={capturedImage}
                alt="Captured garment"
                className="w-full rounded-lg"
              />
              <button
                onClick={resetAnalysis}
                className="w-full px-4 py-2 bg-surface-light border border-surface-border text-text-primary rounded-lg hover:bg-surface-border transition-colors flex items-center justify-center space-x-2"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Scan Another</span>
              </button>
            </div>
          )}

          {/* Analysis Loading */}
          {isAnalyzing && (
            <div className="text-center py-12">
              <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-text-primary font-medium">AI is analyzing the garment...</p>
              <p className="text-sm text-text-muted mt-1">This may take a few seconds</p>
            </div>
          )}

          <canvas ref={canvasRef} className="hidden" />
        </div>

        {/* Analysis Results */}
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">Analysis Results</h2>
          
          {!analysisResult && !isAnalyzing && (
            <div className="text-center py-12">
              <Camera className="w-16 h-16 mx-auto mb-4 text-text-muted" />
              <p className="text-text-secondary">No analysis yet</p>
              <p className="text-sm text-text-muted mt-1">Capture or upload an image to begin</p>
            </div>
          )}

          {analysisResult && (
            <div className="space-y-6">
              {/* Basic Properties */}
              <div className="bg-surface-light rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-3">Garment Properties</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-text-muted">Fabric Type</p>
                    <p className="font-medium text-text-primary">{analysisResult.fabricType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-muted">Color</p>
                    <p className="font-medium text-text-primary">{analysisResult.color}</p>
                  </div>
                </div>
              </div>

              {/* Stains Detected */}
              {analysisResult.stains.length > 0 && (
                <div className="bg-surface-light rounded-lg p-4">
                  <h3 className="font-medium text-text-primary mb-3 flex items-center">
                    <AlertCircle className="w-4 h-4 mr-2 text-yellow-500" />
                    Stains Detected
                  </h3>
                  <ul className="space-y-2">
                    {analysisResult.stains.map((stain, index) => (
                      <li key={index} className="flex items-center space-x-2 text-sm">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <span className="text-text-primary">{stain}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Care Instructions */}
              <div className="bg-surface-light rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-3">Care Instructions</h3>
                <ul className="space-y-2">
                  {analysisResult.careInstructions.map((instruction, index) => (
                    <li key={index} className="flex items-start space-x-3 text-sm">
                      {getCareIcon(instruction)}
                      <span className="text-text-primary">{instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommended Services */}
              <div className="bg-surface-light rounded-lg p-4">
                <h3 className="font-medium text-text-primary mb-3">Recommended Services</h3>
                <div className="space-y-3">
                  {analysisResult.recommendedServices.map((service, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-surface rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium text-text-primary">{service.serviceName}</p>
                        <p className="text-sm text-text-muted">Confidence: {service.confidence}%</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-accent">₹{service.price}</p>
                        <button className="mt-1 px-3 py-1 bg-accent text-white text-xs rounded hover:bg-accent/90 transition-colors">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <button className="flex-1 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
                  Add All Services to Cart
                </button>
                <button
                  onClick={resetAnalysis}
                  className="flex-1 px-4 py-2 bg-surface-light border border-surface-border text-text-primary rounded-lg hover:bg-surface-border transition-colors"
                >
                  Scan Another
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
