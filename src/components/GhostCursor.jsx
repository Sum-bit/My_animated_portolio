import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import './GhostCursor.css';

const GhostCursor = ({
// ... (All props remain the same)
  className,
  style,
  trailLength = 50,
  inertia = 0.5,
  grainIntensity = 0.05,
  bloomStrength = 0.1,
  bloomRadius = 1.0,
  bloomThreshold = 0.025,

  brightness = 1,
  color = '#B19EEF',
  mixBlendMode, // Use blend mode if provided
  edgeIntensity = 0,

  maxDevicePixelRatio = 0.5,
  targetPixels,

  fadeDelayMs,
  fadeDurationMs,
  zIndex = 10,
  children
}) => {
  const containerRef = useRef(null);
  const rendererRef = useRef(null);
  const composerRef = useRef(null);
  const materialRef = useRef(null);
  const bloomPassRef = useRef(null);
  const filmPassRef = useRef(null);

  const trailBufRef = useRef([]);
  const headRef = useRef(0);

  const rafRef = useRef(null);
  const resizeObsRef = useRef(null);
  const currentMouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const velocityRef = useRef(new THREE.Vector2(0, 0));
  const fadeOpacityRef = useRef(1.0);
  const lastMoveTimeRef = useRef(typeof performance !== 'undefined' ? performance.now() : Date.now());
  const pointerActiveRef = useRef(false);
  const runningRef = useRef(false);

  const isTouch = useMemo(
    () => typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0),
    []
  );

  const pixelBudget = targetPixels ?? (isTouch ? 0.9e6 : 1.3e6);
  const fadeDelay = fadeDelayMs ?? (isTouch ? 500 : 1000);
  const fadeDuration = fadeDurationMs ?? (isTouch ? 1000 : 1500);

// --- (Shader code remains unchanged, omitted for brevity) ---
// --- (calculateScale function remains unchanged, omitted for brevity) ---

// Start of main useEffect
useEffect(() => {
    const host = containerRef.current;
    // CRITICAL: Ensure the parent is the main container (App.jsx's outer div)
    const parent = host?.parentElement; 
    if (!host || !parent) return;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isTouch,
      alpha: true, // Alpha must be true for transparency
      depth: false,
      stencil: false,
      powerPreference: isTouch ? 'low-power' : 'high-performance',
      premultipliedAlpha: false,
      preserveDrawingBuffer: false
    });
    renderer.setClearColor(0x000000, 0); // Clear color with alpha 0

    rendererRef.current = renderer;

    renderer.domElement.style.pointerEvents = 'none';
    
    // ⭐️ FIX: Explicitly ensure the canvas element itself is transparent
    renderer.domElement.style.backgroundColor = 'transparent';
    
    if (mixBlendMode) {
      renderer.domElement.style.mixBlendMode = String(mixBlendMode);
    } else {
      renderer.domElement.style.removeProperty('mix-blend-mode');
    }

    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
// ... (Rest of useEffect logic remains unchanged)
// ...

    return () => {
      // Cleanup logic remains unchanged
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    trailLength,
    inertia,
    grainIntensity,
    bloomStrength,
    bloomRadius,
    bloomThreshold,
    pixelBudget,
    fadeDelay,
    fadeDuration,
    isTouch,
    color,
    brightness,
    mixBlendMode,
    edgeIntensity
  ]);

// --- (Other useEffects for prop changes remain unchanged) ---

  const mergedStyle = useMemo(() => ({ zIndex, ...style }), [zIndex, style]);

  return (
    <>
      {/* This is the canvas wrapper (the part that was incorrectly white/gray) */}
      <div 
        ref={containerRef} 
        className={`ghost-cursor ${className ?? ''}`} 
        style={mergedStyle} 
      />
      {children} {/* Renders the rest of your portfolio */}
    </>
  );
};

export default GhostCursor;
