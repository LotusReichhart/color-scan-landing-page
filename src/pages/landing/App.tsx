// src/pages/landing/App.tsx
import React, { useState, useEffect, useRef } from "react";
import { Camera, Moon, Sliders, HardDrive, Download, Play, Copy, RefreshCw, Trash2, ArrowUpDown, Check } from "lucide-react";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { FeatureCard } from "../../components/FeatureCard";
import { FAQSection } from "../../components/FAQSection";
import { useLanguage } from "../../context/LanguageContext";

interface SavedColor {
  id: string;
  hex: string;
  rgb: string;
  name: string;
  timestamp: number;
}

const colorDictionary = [
  { hex: "#ff0000", nameVi: "Đỏ Thuần", nameEn: "Pure Red" },
  { hex: "#ff0055", nameVi: "Đỏ Hồng", nameEn: "Rose Red" },
  { hex: "#ff5e00", nameVi: "Cam Sáng", nameEn: "Vibrant Orange" },
  { hex: "#ffaa00", nameVi: "Vàng Cam", nameEn: "Amber Gold" },
  { hex: "#ffd700", nameVi: "Vàng Ánh Kim", nameEn: "Gold" },
  { hex: "#ffff00", nameVi: "Vàng Chanh", nameEn: "Lemon Yellow" },
  { hex: "#aaff00", nameVi: "Lục Chanh", nameEn: "Lime Green" },
  { hex: "#33ff00", nameVi: "Xanh Lá Sáng", nameEn: "Vibrant Green" },
  { hex: "#00ff66", nameVi: "Xanh Mint", nameEn: "Mint Green" },
  { hex: "#00ffcc", nameVi: "Xanh Ngọc", nameEn: "Teal Emerald" },
  { hex: "#00ffff", nameVi: "Xanh Cyan", nameEn: "Cyan" },
  { hex: "#00aaff", nameVi: "Xanh Trời", nameEn: "Sky Blue" },
  { hex: "#0055ff", nameVi: "Xanh Dương Sáng", nameEn: "Electric Blue" },
  { hex: "#0000ff", nameVi: "Xanh Lam", nameEn: "Pure Blue" },
  { hex: "#5500ff", nameVi: "Xanh Chàm", nameEn: "Indigo" },
  { hex: "#9900ff", nameVi: "Tím Đậm", nameEn: "Deep Purple" },
  { hex: "#d500f9", nameVi: "Tím Neon", nameEn: "Neon Purple" },
  { hex: "#ff00ff", nameVi: "Hồng Sen", nameEn: "Magenta Pink" },
  { hex: "#ff00aa", nameVi: "Hồng Sẫm", nameEn: "Deep Pink" },
  { hex: "#ffffff", nameVi: "Trắng Tinh", nameEn: "Pure White" },
  { hex: "#000000", nameVi: "Đen AMOLED", nameEn: "AMOLED Black" },
  { hex: "#808080", nameVi: "Xám Tro", nameEn: "Slate Grey" },
  { hex: "#800000", nameVi: "Đỏ Đô", nameEn: "Maroon" },
  { hex: "#008000", nameVi: "Xanh Lá Đậm", nameEn: "Forest Green" },
  { hex: "#000080", nameVi: "Xanh Hải Quân", nameEn: "Navy Blue" }
];

const hexToRgb = (hex: string) => {
  const cleanHex = hex.replace("#", "");
  if (cleanHex.length !== 6) return null;
  const r = parseInt(cleanHex.substring(0, 2), 16);
  const g = parseInt(cleanHex.substring(2, 4), 16);
  const b = parseInt(cleanHex.substring(4, 6), 16);
  return { r, g, b };
};

const findClosestColor = (r: number, g: number, b: number) => {
  let minDistance = Infinity;
  let closest = colorDictionary[0];
  for (const color of colorDictionary) {
    const current = hexToRgb(color.hex);
    if (!current) continue;
    const dist = Math.sqrt(
      Math.pow(r - current.r, 2) +
      Math.pow(g - current.g, 2) +
      Math.pow(b - current.b, 2)
    );
    if (dist < minDistance) {
      minDistance = dist;
      closest = color;
    }
  }
  return closest;
};

export const App: React.FC = () => {
  const { language, t } = useLanguage();
  const apkUrl = "#";
  const playStoreUrl = "#";

  const featureIcons = [Camera, Moon, Sliders, HardDrive];

  // Interactive Simulator States
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [currentColor, setCurrentColor] = useState({ r: 0, g: 242, b: 254 });
  const [closestName, setClosestName] = useState({ vi: "Xanh Ngọc", en: "Teal Emerald" });
  const [isLocked, setIsLocked] = useState(false);
  const [savedColors, setSavedColors] = useState<SavedColor[]>([
    { id: "1", hex: "#FF0055", rgb: "255, 0, 85", name: language === "en" ? "Rose Red" : "Đỏ Hồng", timestamp: Date.now() - 60000 },
    { id: "2", hex: "#00F2FE", rgb: "0, 242, 254", name: language === "en" ? "Teal Emerald" : "Xanh Ngọc", timestamp: Date.now() }
  ]);
  const [sortNewest, setSortNewest] = useState(true);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [shutterPulse, setShutterPulse] = useState(false);

  // Redraw canvas with rich abstract colors
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Draw beautiful color circles blend
    const width = canvas.width;
    const height = canvas.height;

    // Clear
    ctx.clearRect(0, 0, width, height);

    // Draw background grid pattern
    ctx.fillStyle = "#0c0e17";
    ctx.fillRect(0, 0, width, height);

    // Draw grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
    ctx.lineWidth = 1;
    const step = 20;
    for (let x = 0; x < width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Radial Gradient 1 - Magenta
    const grad1 = ctx.createRadialGradient(width * 0.3, height * 0.3, 10, width * 0.3, height * 0.3, 150);
    grad1.addColorStop(0, "rgba(255, 0, 85, 0.85)");
    grad1.addColorStop(1, "rgba(255, 0, 85, 0)");
    ctx.fillStyle = grad1;
    ctx.beginPath();
    ctx.arc(width * 0.3, height * 0.3, 150, 0, Math.PI * 2);
    ctx.fill();

    // Radial Gradient 2 - Teal
    const grad2 = ctx.createRadialGradient(width * 0.7, height * 0.4, 10, width * 0.7, height * 0.4, 160);
    grad2.addColorStop(0, "rgba(0, 242, 254, 0.95)");
    grad2.addColorStop(1, "rgba(0, 242, 254, 0)");
    ctx.fillStyle = grad2;
    ctx.beginPath();
    ctx.arc(width * 0.7, height * 0.4, 160, 0, Math.PI * 2);
    ctx.fill();

    // Radial Gradient 3 - Purple
    const grad3 = ctx.createRadialGradient(width * 0.5, height * 0.75, 10, width * 0.5, height * 0.75, 140);
    grad3.addColorStop(0, "rgba(155, 81, 224, 0.85)");
    grad3.addColorStop(1, "rgba(155, 81, 224, 0)");
    ctx.fillStyle = grad3;
    ctx.beginPath();
    ctx.arc(width * 0.5, height * 0.75, 140, 0, Math.PI * 2);
    ctx.fill();

    // Radial Gradient 4 - Orange
    const grad4 = ctx.createRadialGradient(width * 0.2, height * 0.7, 5, width * 0.2, height * 0.7, 100);
    grad4.addColorStop(0, "rgba(255, 153, 0, 0.75)");
    grad4.addColorStop(1, "rgba(255, 153, 0, 0)");
    ctx.fillStyle = grad4;
    ctx.beginPath();
    ctx.arc(width * 0.2, height * 0.7, 100, 0, Math.PI * 2);
    ctx.fill();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isLocked) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    
    // Support high DPI if needed, but client dimensions are enough for simple matching
    const x = Math.min(canvas.width - 1, Math.max(0, ((e.clientX - rect.left) / rect.width) * canvas.width));
    const y = Math.min(canvas.height - 1, Math.max(0, ((e.clientY - rect.top) / rect.height) * canvas.height));

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      const pixel = ctx.getImageData(x, y, 1, 1).data;
      const r = pixel[0];
      const g = pixel[1];
      const b = pixel[2];

      setCurrentColor({ r, g, b });
      const closest = findClosestColor(r, g, b);
      setClosestName({ vi: closest.nameVi, en: closest.nameEn });
    } catch (err) {
      console.error("Canvas read error:", err);
    }
  };

  const currentHex = "#" + [currentColor.r, currentColor.g, currentColor.b].map(x => {
    const hexStr = x.toString(16);
    return hexStr.length === 1 ? "0" + hexStr : hexStr;
  }).join("").toUpperCase();

  const currentRgbStr = `${currentColor.r}, ${currentColor.g}, ${currentColor.b}`;

  // Complementary color calculation
  const compColor = {
    r: 255 - currentColor.r,
    g: 255 - currentColor.g,
    b: 255 - currentColor.b
  };
  const compHex = "#" + [compColor.r, compColor.g, compColor.b].map(x => {
    const hexStr = x.toString(16);
    return hexStr.length === 1 ? "0" + hexStr : hexStr;
  }).join("").toUpperCase();

  const handleFreezeToggle = () => {
    setShutterPulse(true);
    setTimeout(() => setShutterPulse(false), 300);
    setIsLocked(!isLocked);
  };

  const handleCopyCode = () => {
    const formatted = `Name: ${language === "en" ? closestName.en : closestName.vi} | HEX: ${currentHex} | RGB: rgb(${currentRgbStr})`;
    navigator.clipboard.writeText(formatted).then(() => {
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    });
  };

  const handleSaveColor = () => {
    const activeName = language === "en" ? closestName.en : closestName.vi;
    const newItem: SavedColor = {
      id: Date.now().toString(),
      hex: currentHex,
      rgb: currentRgbStr,
      name: activeName,
      timestamp: Date.now()
    };
    setSavedColors([newItem, ...savedColors]);
  };

  const handleDeleteSaved = (id: string) => {
    setSavedColors(savedColors.filter(c => c.id !== id));
  };

  const sortedSavedColors = [...savedColors].sort((a, b) => {
    return sortNewest ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
  });

  return (
    <div className="landing-app">
      <Header />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="glow-container">
          <div className="glow-orb glow-orb-1"></div>
          <div className="glow-orb glow-orb-2"></div>
        </div>

        <div className="container hero-container">
          <div className="hero-content animate-fade-up">
            <h1 className="title-lg hero-title">
              {t.hero.title.split(", ").map((part, i) => (
                <span key={i} className={i === 1 ? "gradient-text" : ""}>
                  {part}{i === 0 ? ", " : ""}
                </span>
              ))}
            </h1>
            <p className="hero-subtitle">{t.hero.subtitle}</p>
            
            <div id="download" className="hero-ctas">
              <a href={apkUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">
                <Download size={20} />
                <span>{t.hero.downloadApk}</span>
              </a>
              
              <a href={playStoreUrl} className="btn-secondary" target="_blank" rel="noopener noreferrer">
                <Play size={20} fill="currentColor" />
                <div className="btn-text-group">
                  <span className="btn-main-text">{t.hero.googlePlay}</span>
                  <span className="btn-sub-text">{t.hero.playstoreSubtitle}</span>
                </div>
              </a>
            </div>
          </div>

          {/* Interactive Mobile Device Color Simulator */}
          <div className="hero-media animate-fade-up delay-200">
            <div className="simulator-device-frame">
              <div className="simulator-camera-notch"></div>
              
              {/* App Layout Container */}
              <div className="app-container">
                {/* Header */}
                <div className="app-header">
                  <Camera size={16} className="app-header-icon" />
                  <span className="app-header-title">Color Scan Mobile</span>
                  <div className="app-header-status-dot"></div>
                </div>

                {/* Viewfinder Canvas */}
                <div className="app-viewfinder-wrapper">
                  <canvas
                    ref={canvasRef}
                    width={300}
                    height={260}
                    onMouseMove={handleMouseMove}
                    className={`app-canvas ${isLocked ? "canvas-locked" : ""}`}
                  />
                  
                  {/* Crosshair target in the exact center */}
                  <div className={`app-crosshair ${isLocked ? "crosshair-locked" : ""}`}>
                    <div className="crosshair-dot"></div>
                  </div>

                  {/* Indicator showing scanning vs locked */}
                  <div className="app-status-badge">
                    {isLocked ? (
                      <span className="badge-locked">{language === "en" ? "LOCKED" : "ĐÃ KHÓA"}</span>
                    ) : (
                      <span className="badge-scanning">{language === "en" ? "SCANNING" : "ĐANG QUÉT"}</span>
                    )}
                  </div>
                </div>

                {/* Shutter & Controls Row */}
                <div className="app-shutter-row">
                  <button 
                    onClick={handleFreezeToggle} 
                    className={`app-shutter-btn ${shutterPulse ? "pulse" : ""} ${isLocked ? "shutter-locked" : ""}`}
                    title={isLocked ? "Unfreeze preview" : "Freeze color"}
                  >
                    {isLocked ? <RefreshCw size={18} /> : <div className="shutter-circle"></div>}
                  </button>

                  <button 
                    onClick={handleSaveColor} 
                    className="app-save-btn" 
                    title="Save to Room DB"
                  >
                    {language === "en" ? "Save" : "Lưu"}
                  </button>
                </div>

                {/* Dynamic Panel Details */}
                <div className="app-details-panel">
                  {/* Selected Color indicator block */}
                  <div className="panel-color-indicator-row">
                    <div className="color-preview-block" style={{ backgroundColor: currentHex }}></div>
                    <div className="color-name-group">
                      <span className="color-name-lbl">{language === "en" ? closestName.en : closestName.vi}</span>
                      <span className="color-hex-lbl">{currentHex}</span>
                    </div>
                  </div>

                  {/* RGB and Complementary info */}
                  <div className="panel-data-grid">
                    <div className="data-item">
                      <span className="data-item-title">RGB</span>
                      <span className="data-item-value">{currentRgbStr}</span>
                    </div>
                    <div className="data-item">
                      <span className="data-item-title">{language === "en" ? "Complementary" : "Màu Bổ Túc"}</span>
                      <div className="comp-color-group">
                        <div className="comp-mini-box" style={{ backgroundColor: compHex }}></div>
                        <span className="data-item-value font-mono">{compHex}</span>
                      </div>
                    </div>
                  </div>

                  {/* Clipboard copy action */}
                  <button onClick={handleCopyCode} className="app-copy-btn">
                    {copyFeedback ? (
                      <>
                        <Check size={14} className="icon-pulse" />
                        <span>{language === "en" ? "Copied!" : "Đã sao chép!"}</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} />
                        <span>{language === "en" ? "Copy details" : "Sao chép mã màu"}</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Room SQLite History list mockup inside simulator */}
                <div className="app-sqlite-history">
                  <div className="history-header-row">
                    <span className="history-header-title">Room DB ({savedColors.length})</span>
                    <button 
                      onClick={() => setSortNewest(!sortNewest)} 
                      className="history-sort-btn"
                      title="Sort timestamp"
                    >
                      <ArrowUpDown size={12} />
                    </button>
                  </div>
                  
                  <div className="history-scroll-list">
                    {sortedSavedColors.length === 0 ? (
                      <span className="history-empty">{language === "en" ? "No saved colors" : "Chưa lưu màu nào"}</span>
                    ) : (
                      sortedSavedColors.map(item => (
                        <div key={item.id} className="history-item">
                          <div className="history-item-color" style={{ backgroundColor: item.hex }}></div>
                          <div className="history-item-desc">
                            <span className="item-name">{item.name}</span>
                            <span className="item-hex">{item.hex}</span>
                          </div>
                          <button onClick={() => handleDeleteSaved(item.id)} className="item-delete-btn">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="features-header text-center">
            <h2 className="title-md section-title">{t.features.title}</h2>
            <p className="section-subtitle">{t.features.subtitle}</p>
          </div>

          <div className="features-grid">
            {t.features.list.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={featureIcons[index]}
                title={feature.title}
                desc={feature.desc}
                delayIndex={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      {/* Bottom CTA Section */}
      <section className="cta-banner-section">
        <div className="container">
          <div className="glass-panel cta-banner animate-fade-up">
            <div className="cta-glow"></div>
            <h2 className="title-md cta-title">
              Ready to Upgrade Your <span className="gradient-text">Color Toolkit</span>?
            </h2>
            <p className="cta-desc">
              Get the latest version of Color Scan today and experience offline color analysis on the go.
            </p>
            <div className="cta-buttons">
              <a href={apkUrl} className="btn-primary" target="_blank" rel="noopener noreferrer">
                <Download size={20} />
                <span>{t.hero.downloadApk}</span>
              </a>
              <a href={playStoreUrl} className="btn-secondary" target="_blank" rel="noopener noreferrer">
                <Play size={20} fill="currentColor" />
                <span>{t.hero.googlePlay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />

      <style>{`
        .landing-app {
          position: relative;
          width: 100%;
          min-height: 100vh;
        }

        .hero-section {
          position: relative;
          padding: 8rem 0 6rem;
          overflow: hidden;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: center;
          gap: 4rem;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .hero-title {
          font-family: var(--font-heading);
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-secondary);
          line-height: 1.7;
          max-width: 580px;
        }

        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
        }

        .btn-text-group {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.2;
        }

        .btn-main-text {
          font-size: 0.95rem;
          font-weight: 700;
        }

        .btn-sub-text {
          font-size: 0.7rem;
          font-weight: 400;
          opacity: 0.8;
        }

        .hero-media {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }

        /* Device Frame Styling */
        .simulator-device-frame {
          position: relative;
          width: 320px;
          height: 640px;
          border-radius: 40px;
          border: 10px solid #1c1f2b;
          background: #090b11;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.8), 
                      0 0 40px rgba(0, 242, 254, 0.15);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }

        .simulator-camera-notch {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 110px;
          height: 18px;
          background: #1c1f2b;
          border-bottom-left-radius: 12px;
          border-bottom-right-radius: 12px;
          z-index: 10;
        }

        .app-container {
          display: flex;
          flex-direction: column;
          height: 100%;
          padding-top: 18px;
          font-family: system-ui, -apple-system, sans-serif;
          overflow: hidden;
        }

        .app-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          background: #090b11;
        }

        .app-header-icon {
          color: var(--accent-teal);
        }

        .app-header-title {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .app-header-status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #33ff00;
          box-shadow: 0 0 6px #33ff00;
        }

        .app-viewfinder-wrapper {
          position: relative;
          width: 100%;
          height: 200px;
          background: #000;
          overflow: hidden;
        }

        .app-canvas {
          display: block;
          width: 100%;
          height: 100%;
          cursor: crosshair;
          transition: filter 0.3s;
        }

        .canvas-locked {
          filter: brightness(0.7);
        }

        .app-crosshair {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 30px;
          height: 30px;
          border: 2px solid white;
          border-radius: 50%;
          pointer-events: none;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s, border-color 0.2s;
        }

        .crosshair-locked {
          border-color: var(--accent-magenta);
          transform: translate(-50%, -50%) scale(1.1);
        }

        .crosshair-dot {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: white;
        }

        .app-status-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          font-size: 0.6rem;
          font-weight: 800;
          padding: 3px 6px;
          border-radius: 4px;
          backdrop-filter: blur(4px);
          pointer-events: none;
        }

        .badge-scanning {
          background: rgba(51, 255, 0, 0.2);
          border: 1px solid rgba(51, 255, 0, 0.4);
          color: #33ff00;
        }

        .badge-locked {
          background: rgba(255, 0, 85, 0.2);
          border: 1px solid rgba(255, 0, 85, 0.4);
          color: #ff0055;
        }

        .app-shutter-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 16px;
          background: #0c0e17;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .app-shutter-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: white;
          border: 3px solid #1c1f2b;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.2s, background-color 0.2s;
          color: #121520;
          padding: 0;
        }

        .app-shutter-btn:hover {
          transform: scale(1.05);
        }

        .shutter-circle {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #000;
        }

        .shutter-locked {
          background-color: var(--accent-magenta);
          color: white;
          border-color: rgba(255, 255, 255, 0.2);
        }

        .app-shutter-btn.pulse {
          animation: cameraShutterFlash 0.3s;
        }

        @keyframes cameraShutterFlash {
          0% { transform: scale(0.9); background-color: #fff; }
          50% { background-color: #ff0055; }
          100% { transform: scale(1); }
        }

        .app-save-btn {
          background: var(--bg-glass);
          color: white;
          border: 1px solid var(--border-glass);
          border-radius: 6px;
          padding: 4px 10px;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .app-save-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--border-glass-active);
        }

        .app-details-panel {
          padding: 10px 14px;
          background: #090b11;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .panel-color-indicator-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .color-preview-block {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
          transition: background-color 0.1s;
        }

        .color-name-group {
          display: flex;
          flex-direction: column;
        }

        .color-name-lbl {
          font-size: 0.85rem;
          font-weight: 700;
          color: white;
        }

        .color-hex-lbl {
          font-size: 0.7rem;
          color: var(--text-secondary);
          font-family: monospace;
        }

        .panel-data-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .data-item {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 4px 8px;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
        }

        .data-item-title {
          font-size: 0.55rem;
          text-transform: uppercase;
          color: var(--text-muted);
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .data-item-value {
          font-size: 0.7rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .comp-color-group {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .comp-mini-box {
          width: 10px;
          height: 10px;
          border-radius: 2px;
        }

        .font-mono {
          font-family: monospace;
        }

        .app-copy-btn {
          background: var(--accent-gradient);
          border: none;
          color: white;
          padding: 6px;
          border-radius: 6px;
          font-size: 0.75rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: var(--transition-smooth);
        }

        .app-copy-btn:hover {
          opacity: 0.9;
        }

        .icon-pulse {
          animation: scalePulse 0.3s;
        }

        @keyframes scalePulse {
          0% { transform: scale(0.5); }
          100% { transform: scale(1); }
        }

        /* Room SQLite History list */
        .app-sqlite-history {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: #06070a;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          overflow: hidden;
        }

        .history-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 12px;
          background: rgba(255, 255, 255, 0.01);
          border-bottom: 1px solid rgba(255, 255, 255, 0.03);
        }

        .history-header-title {
          font-size: 0.65rem;
          font-weight: 700;
          text-transform: uppercase;
          color: var(--text-muted);
          letter-spacing: 0.03em;
        }

        .history-sort-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 2px;
          border-radius: 4px;
        }

        .history-sort-btn:hover {
          color: white;
        }

        .history-scroll-list {
          flex: 1;
          overflow-y: auto;
          padding: 6px 10px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        /* custom scrollbar for mini list */
        .history-scroll-list::-webkit-scrollbar {
          width: 4px;
        }
        .history-scroll-list::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 2px;
        }

        .history-empty {
          font-size: 0.65rem;
          color: var(--text-muted);
          text-align: center;
          padding-top: 12px;
          font-style: italic;
        }

        .history-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 4px 8px;
          border-radius: 6px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.02);
          animation: fadeSlideIn 0.3s;
        }

        @keyframes fadeSlideIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .history-item-color {
          width: 14px;
          height: 14px;
          border-radius: 3px;
        }

        .history-item-desc {
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .item-name {
          font-size: 0.65rem;
          font-weight: 600;
          color: white;
        }

        .item-hex {
          font-size: 0.55rem;
          color: var(--text-muted);
          font-family: monospace;
        }

        .item-delete-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          padding: 2px;
          border-radius: 4px;
        }

        .item-delete-btn:hover {
          color: var(--accent-magenta);
        }

        /* Features Section */
        .features-section {
          padding: 8rem 0;
          background-color: rgba(9, 11, 17, 0.3);
          border-top: 1px solid var(--border-glass);
          border-bottom: 1px solid var(--border-glass);
        }

        .features-header {
          margin-bottom: 5rem;
        }

        .section-title {
          margin-bottom: 1rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
          font-size: 1.05rem;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        /* Bottom CTA section */
        .cta-banner-section {
          padding: 4rem 0 8rem;
        }

        .cta-banner {
          position: relative;
          padding: 5rem 3rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.5rem;
          overflow: hidden;
        }

        .cta-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 400px;
          height: 200px;
          background: var(--accent-gradient);
          filter: blur(100px);
          opacity: 0.15;
          z-index: 0;
          pointer-events: none;
        }

        .cta-title {
          z-index: 1;
          max-width: 700px;
        }

        .cta-desc {
          font-size: 1.1rem;
          color: var(--text-secondary);
          max-width: 600px;
          z-index: 1;
          margin-bottom: 1rem;
        }

        .cta-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 1.25rem;
          z-index: 1;
        }

        .text-center {
          text-align: center;
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 5rem;
            text-align: center;
          }
          .hero-content {
            align-items: center;
          }
          .hero-subtitle {
            margin: 0 auto;
          }
          .hero-ctas {
            justify-content: center;
          }
          .features-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 5rem 0 3rem;
          }
          .features-section {
            padding: 5rem 0;
          }
          .cta-banner {
            padding: 3.5rem 1.5rem;
          }
          .cta-buttons {
            flex-direction: column;
            width: 100%;
          }
          .cta-buttons a {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};
