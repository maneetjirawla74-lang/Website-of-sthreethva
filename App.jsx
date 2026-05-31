import React, { useState, useMemo, useRef, useEffect } from 'react';
import { X, ShoppingBag, ChevronRight, ChevronLeft, Info, Check, Sparkles, Ruler, Phone, MessageCircle, Mic, MicOff, MapPin, Layers, Camera, Upload, Rocket, Image as ImageIcon, Plus, CheckCircle2, Circle, Copy, ExternalLink, Star, Quote } from 'lucide-react';

// ============================================================================
// FULL COLOUR CHART — 70 shades across every family
// ============================================================================
const COLORS = [
  // Reds
  { id: 'crimson', name: 'Crimson Red', hex: '#9B1B30' },
  { id: 'scarlet', name: 'Bright Red', hex: '#C8102E' },
  { id: 'cherry', name: 'Cherry', hex: '#D2042D' },
  { id: 'maroon', name: 'Maroon', hex: '#5C1A1B' },
  { id: 'wine', name: 'Wine', hex: '#722F37' },
  { id: 'rust', name: 'Rust', hex: '#B7410E' },
  { id: 'brick', name: 'Brick', hex: '#9C3B2E' },
  { id: 'tomato', name: 'Tomato', hex: '#E14434' },
  // Pinks
  { id: 'rani', name: 'Rani Pink', hex: '#D6336C' },
  { id: 'magenta', name: 'Magenta', hex: '#C71585' },
  { id: 'fuchsia', name: 'Fuchsia', hex: '#E0218A' },
  { id: 'rose', name: 'Rose Pink', hex: '#D4929C' },
  { id: 'blush', name: 'Blush', hex: '#E8B4B8' },
  { id: 'babypink', name: 'Baby Pink', hex: '#F4C2C2' },
  { id: 'dustyrose', name: 'Dusty Rose', hex: '#C08081' },
  { id: 'onion', name: 'Onion Pink', hex: '#E29CAC' },
  // Oranges & Peach
  { id: 'peach', name: 'Peach', hex: '#F2B5A0' },
  { id: 'coral', name: 'Coral', hex: '#E8836B' },
  { id: 'orange', name: 'Orange', hex: '#E8742C' },
  { id: 'tangerine', name: 'Tangerine', hex: '#F28500' },
  { id: 'apricot', name: 'Apricot', hex: '#ED9B59' },
  { id: 'salmon', name: 'Salmon', hex: '#E9967A' },
  // Yellows & Gold
  { id: 'marigold', name: 'Marigold', hex: '#E8A317' },
  { id: 'mustard', name: 'Mustard', hex: '#C9A227' },
  { id: 'sunshine', name: 'Sunshine', hex: '#F4C430' },
  { id: 'lemon', name: 'Lemon', hex: '#E8D04A' },
  { id: 'cream-y', name: 'Butter', hex: '#F0E2A0' },
  { id: 'gold', name: 'Gold', hex: '#B8915A' },
  { id: 'antique', name: 'Antique Gold', hex: '#C5A253' },
  // Greens
  { id: 'mint', name: 'Mint', hex: '#9CCBA9' },
  { id: 'pista', name: 'Pista Green', hex: '#B5C98E' },
  { id: 'parrot', name: 'Parrot Green', hex: '#7BB661' },
  { id: 'emerald', name: 'Emerald', hex: '#1F5F4A' },
  { id: 'bottle', name: 'Bottle Green', hex: '#15403A' },
  { id: 'olive', name: 'Olive', hex: '#6B7B3A' },
  { id: 'fern', name: 'Fern Green', hex: '#4F7942' },
  { id: 'sage', name: 'Sage', hex: '#A3B18A' },
  // Teals & Cyans
  { id: 'teal', name: 'Teal', hex: '#0E7C7B' },
  { id: 'turquoise', name: 'Turquoise', hex: '#30A7A1' },
  { id: 'peacock', name: 'Peacock', hex: '#1A6F8B' },
  { id: 'aqua', name: 'Aqua', hex: '#6BC4C0' },
  // Blues
  { id: 'sky', name: 'Sky Blue', hex: '#74B3CE' },
  { id: 'powder', name: 'Powder Blue', hex: '#A7C7E7' },
  { id: 'cobalt', name: 'Cobalt', hex: '#2A52BE' },
  { id: 'royal-blue', name: 'Royal Blue', hex: '#1E3A8A' },
  { id: 'navy', name: 'Navy', hex: '#1B2A4A' },
  { id: 'denim', name: 'Denim', hex: '#4A6D8C' },
  { id: 'ink', name: 'Ink Blue', hex: '#2C3E66' },
  // Purples
  { id: 'lavender', name: 'Lavender', hex: '#B084CC' },
  { id: 'lilac', name: 'Lilac', hex: '#C8A2C8' },
  { id: 'purple', name: 'Purple', hex: '#5B2C82' },
  { id: 'violet', name: 'Violet', hex: '#7F3FBF' },
  { id: 'plum', name: 'Plum', hex: '#6D3B5E' },
  { id: 'grape', name: 'Grape', hex: '#4A235A' },
  { id: 'mauve', name: 'Mauve', hex: '#9B7B9B' },
  // Browns & Earth
  { id: 'coffee', name: 'Coffee', hex: '#5C4033' },
  { id: 'chocolate', name: 'Chocolate', hex: '#3F2A1D' },
  { id: 'caramel', name: 'Caramel', hex: '#A6713E' },
  { id: 'tan', name: 'Tan', hex: '#C19A6B' },
  { id: 'sand', name: 'Sand', hex: '#D2B48C' },
  // Metallics & Neutrals
  { id: 'champagne', name: 'Champagne', hex: '#D4B998' },
  { id: 'rosegold', name: 'Rose Gold', hex: '#C9938A' },
  { id: 'copper', name: 'Copper', hex: '#B87333' },
  { id: 'silver', name: 'Silver', hex: '#BFC1C2' },
  { id: 'ivory', name: 'Ivory', hex: '#F0E6D2' },
  { id: 'offwhite', name: 'Off White', hex: '#F5F0E6' },
  { id: 'beige', name: 'Beige', hex: '#D9C7A8' },
  { id: 'grey', name: 'Steel Grey', hex: '#8A8D8F' },
  { id: 'charcoal', name: 'Charcoal', hex: '#3A3A3A' },
  { id: 'black', name: 'Black', hex: '#1F1A17' },
];
const hexOf = (id) => COLORS.find(c => c.id === id)?.hex || '#9B4A5A';
const nameOf = (id) => COLORS.find(c => c.id === id)?.name || '';
const POPULAR_COLORS = ['crimson','maroon','rani','magenta','peach','marigold','gold','emerald','bottle','royal-blue','navy','black'];

// ============================================================================
// PRODUCTS — each with its own layers/styles/fabrics
// ============================================================================
// Shared cloth lists (10 each) — used across sections
const F_BLOUSE = [
  { id: 'silk', name: 'Pure Silk', note: 'Shiny and rich' },
  { id: 'velvet', name: 'Velvet', note: 'Soft, thick, royal' },
  { id: 'brocade', name: 'Brocade', note: 'Woven raised design' },
  { id: 'net', name: 'Net', note: 'Light, see-through' },
  { id: 'rawsilk', name: 'Raw Silk', note: 'Textured finish' },
  { id: 'georgette', name: 'Georgette', note: 'Soft and flowy' },
  { id: 'satin', name: 'Satin', note: 'Smooth and glossy' },
  { id: 'banarasi', name: 'Banarasi', note: 'Gold woven work' },
  { id: 'organza', name: 'Organza', note: 'Crisp and sheer' },
  { id: 'cotton', name: 'Cotton', note: 'Comfortable, daily' },
];
const F_DUPATTA = [
  { id: 'net', name: 'Net', note: 'Light and airy' },
  { id: 'organza', name: 'Organza', note: 'Crisp, sheer shine' },
  { id: 'chiffon', name: 'Chiffon', note: 'Soft and floaty' },
  { id: 'georgette', name: 'Georgette', note: 'Flowy drape' },
  { id: 'silk', name: 'Silk', note: 'Rich and smooth' },
  { id: 'tissue', name: 'Tissue', note: 'Shimmery, delicate' },
  { id: 'banarasi', name: 'Banarasi', note: 'Gold woven work' },
  { id: 'velvet', name: 'Velvet', note: 'Heavy and warm' },
  { id: 'cotton', name: 'Cotton', note: 'Light, breathable' },
  { id: 'lace', name: 'Lace', note: 'Delicate net lace' },
];
const F_BORDER = [
  { id: 'zari', name: 'Zari', note: 'Golden thread border' },
  { id: 'lace', name: 'Lace', note: 'Delicate lace edge' },
  { id: 'velvet', name: 'Velvet', note: 'Rich velvet trim' },
  { id: 'satin', name: 'Satin', note: 'Smooth glossy edge' },
  { id: 'tissue', name: 'Tissue', note: 'Shimmery border' },
  { id: 'sequin', name: 'Sequin', note: 'Sparkling edge' },
  { id: 'silk', name: 'Silk', note: 'Classic silk border' },
  { id: 'organza', name: 'Organza', note: 'Sheer crisp border' },
  { id: 'cotton', name: 'Cotton', note: 'Simple cotton edge' },
  { id: 'plain', name: 'Plain', note: 'No extra border cloth' },
];
const F_LEHENGA = [
  { id: 'silk', name: 'Pure Silk', note: 'Royal, shiny, premium' },
  { id: 'velvet', name: 'Velvet', note: 'Soft, thick, winter favourite' },
  { id: 'georgette', name: 'Georgette', note: 'Light and flowy' },
  { id: 'net', name: 'Net', note: 'See-through, modern' },
  { id: 'chanderi', name: 'Chanderi', note: 'Traditional handloom' },
  { id: 'rawsilk', name: 'Raw Silk', note: 'Textured, rich finish' },
  { id: 'banarasi', name: 'Banarasi Silk', note: 'Woven gold work, regal' },
  { id: 'organza', name: 'Organza', note: 'Crisp, sheer, airy' },
  { id: 'taffeta', name: 'Taffeta Silk', note: 'Stiff, holds big flares' },
  { id: 'brocade', name: 'Brocade', note: 'Rich raised patterns' },
];
const F_SAREE = [
  { id: 'silk', name: 'Silk', note: 'Classic and elegant' },
  { id: 'georgette', name: 'Georgette', note: 'Light, easy to drape' },
  { id: 'chiffon', name: 'Chiffon', note: 'Soft and flowy' },
  { id: 'banarasi', name: 'Banarasi', note: 'Rich woven silk' },
  { id: 'cotton', name: 'Cotton', note: 'Comfortable, daily wear' },
  { id: 'organza', name: 'Organza', note: 'Crisp and sheer' },
  { id: 'kanjivaram', name: 'Kanjivaram', note: 'South silk, temple border' },
  { id: 'linen-saree', name: 'Linen', note: 'Light, breathable, classy' },
  { id: 'tussar', name: 'Tussar Silk', note: 'Natural texture, earthy' },
  { id: 'satin', name: 'Satin', note: 'Smooth, glossy fall' },
];
const F_KURTI = [
  { id: 'cotton', name: 'Cotton', note: 'Breathable, daily comfort' },
  { id: 'rayon', name: 'Rayon', note: 'Soft, smooth drape' },
  { id: 'silk', name: 'Silk', note: 'Festive and premium' },
  { id: 'linen', name: 'Linen', note: 'Light, summer-friendly' },
  { id: 'georgette', name: 'Georgette', note: 'Flowy, party-ready' },
  { id: 'chanderi', name: 'Chanderi', note: 'Traditional feel' },
  { id: 'muslin', name: 'Muslin', note: 'Very soft, airy comfort' },
  { id: 'crepe', name: 'Crepe', note: 'Smooth, slight stretch' },
  { id: 'khadi', name: 'Khadi', note: 'Handspun, earthy, cool' },
  { id: 'modal', name: 'Modal', note: 'Silky-soft, easy care' },
];

const PRODUCTS = {
  lehenga: {
    id: 'lehenga', name: 'Lehenga', emoji: '👑', desc: 'Skirt, blouse & dupatta',
    layers: {
      top: { label: 'Blouse', emoji: '👚', colorLabel: 'Blouse Colour', fabricLabel: 'Blouse Cloth', fabrics: F_BLOUSE, styles: [
        { id: 'sweetheart', name: 'Heart Neck' }, { id: 'round', name: 'Round Neck' },
        { id: 'vneck', name: 'V-Neck' }, { id: 'corset', name: 'Corset' },
        { id: 'cape', name: 'Cape Style' }, { id: 'crop', name: 'Crop Top' },
        { id: 'offshoulder', name: 'Off-Shoulder' }, { id: 'halter', name: 'Halter Neck' },
        { id: 'highneck', name: 'High Neck' }, { id: 'backless', name: 'Backless' },
      ]},
      bottom: { label: 'Skirt', emoji: '👗', colorLabel: 'Skirt Colour', fabricLabel: 'Skirt Cloth', fabrics: F_LEHENGA, styles: [
        { id: 'a-line', name: 'A-Line Flare' }, { id: 'circular', name: 'Full Circle' },
        { id: 'mermaid', name: 'Fish Cut' }, { id: 'flared', name: 'Royal Flare' },
        { id: 'panelled', name: 'Panelled Kali' }, { id: 'straight', name: 'Straight Cut' },
        { id: 'ruffle', name: 'Ruffle Layers' }, { id: 'trail', name: 'Long Trail' },
      ]},
      third: { label: 'Dupatta', emoji: '🧣', colorLabel: 'Dupatta Colour', fabricLabel: 'Dupatta Cloth', fabrics: F_DUPATTA, styles: [
        { id: 'one-shoulder', name: 'One Shoulder' }, { id: 'cape', name: 'Cape Drape' },
        { id: 'sheer', name: 'Light & Sheer' }, { id: 'heavy', name: 'Heavy Border' },
        { id: 'double', name: 'Double Dupatta' }, { id: 'front-pin', name: 'Front Pinned' },
        { id: 'both-shoulder', name: 'Both Shoulders' }, { id: 'no-dupatta', name: 'No Dupatta' },
      ]},
    },
  },
  saree: {
    id: 'saree', name: 'Saree', emoji: '🌸', desc: 'Drape, blouse & pallu',
    layers: {
      top: { label: 'Blouse', emoji: '👚', colorLabel: 'Blouse Colour', fabricLabel: 'Blouse Cloth', fabrics: F_BLOUSE, styles: [
        { id: 'sweetheart', name: 'Heart Neck' }, { id: 'round', name: 'Round Neck' },
        { id: 'deepback', name: 'Deep Back' }, { id: 'highneck', name: 'High Neck' },
        { id: 'boat', name: 'Boat Neck' }, { id: 'halter', name: 'Halter' },
        { id: 'collar', name: 'Collar Neck' }, { id: 'sleeveless', name: 'Sleeveless' },
        { id: 'elbow', name: 'Elbow Sleeve' }, { id: 'fullsleeve', name: 'Full Sleeve' },
      ]},
      bottom: { label: 'Drape Style', emoji: '🌊', colorLabel: 'Saree Colour', fabricLabel: 'Saree Cloth', fabrics: F_SAREE, styles: [
        { id: 'classic', name: 'Classic Style' }, { id: 'lehenga-drape', name: 'Lehenga Style' },
        { id: 'butterfly', name: 'Butterfly' }, { id: 'gujarati', name: 'Gujarati Style' },
        { id: 'bengali', name: 'Bengali Style' }, { id: 'mermaid-drape', name: 'Mermaid Style' },
        { id: 'dhoti-drape', name: 'Dhoti Style' }, { id: 'seedha', name: 'Seedha Pallu' },
      ]},
      third: { label: 'Pallu & Border', emoji: '✨', colorLabel: 'Border Colour', fabricLabel: 'Border Cloth', fabrics: F_BORDER, styles: [
        { id: 'plain', name: 'Plain Border' }, { id: 'zari', name: 'Zari Border' },
        { id: 'lace', name: 'Lace Border' }, { id: 'heavy-pallu', name: 'Heavy Pallu' },
        { id: 'tassel', name: 'Tassel Edge' }, { id: 'ruffle-edge', name: 'Ruffle Edge' },
        { id: 'scalloped', name: 'Scalloped' }, { id: 'contrast', name: 'Contrast Border' },
      ]},
    },
  },
  kurti: {
    id: 'kurti', name: 'Kurti Set', emoji: '🌼', desc: 'Kurti, bottom & dupatta',
    layers: {
      top: { label: 'Kurti', emoji: '👕', colorLabel: 'Kurti Colour', fabricLabel: 'Kurti Cloth', fabrics: F_KURTI, styles: [
        { id: 'straight', name: 'Straight Cut' }, { id: 'a-line', name: 'A-Line' },
        { id: 'flared', name: 'Flared' }, { id: 'angrakha', name: 'Angrakha' },
        { id: 'highlow', name: 'High-Low' }, { id: 'peplum', name: 'Peplum' },
        { id: 'frontslit', name: 'Front Slit' }, { id: 'asymmetric', name: 'Side Cut' },
      ]},
      bottom: { label: 'Bottom', emoji: '👖', colorLabel: 'Bottom Colour', fabricLabel: 'Bottom Cloth', fabrics: F_KURTI, styles: [
        { id: 'palazzo', name: 'Palazzo' }, { id: 'churidar', name: 'Churidar' },
        { id: 'sharara', name: 'Sharara' }, { id: 'patiala', name: 'Patiala' },
        { id: 'straight-pant', name: 'Straight Pants' }, { id: 'dhoti-pant', name: 'Dhoti Pants' },
        { id: 'cigarette', name: 'Cigarette Pants' }, { id: 'skirt', name: 'Skirt' },
      ]},
      third: { label: 'Dupatta', emoji: '🧣', colorLabel: 'Dupatta Colour', fabricLabel: 'Dupatta Cloth', fabrics: F_DUPATTA, styles: [
        { id: 'simple', name: 'Simple Drape' }, { id: 'printed', name: 'Printed' },
        { id: 'bandhani', name: 'Bandhani' }, { id: 'embroidered', name: 'Embroidered' },
        { id: 'sheer', name: 'Light Sheer' }, { id: 'shawl', name: 'Shawl Style' },
        { id: 'no-dupatta', name: 'No Dupatta' },
      ]},
    },
  },
};
const fabName = (productId, layerKey, fabId) => PRODUCTS[productId]?.layers[layerKey]?.fabrics?.find(f => f.id === fabId)?.name || '';
const PRODUCT_DEFAULTS = {
  lehenga: { topStyle: 'sweetheart', bottomStyle: 'a-line', thirdStyle: 'one-shoulder', topFabric: 'silk', bottomFabric: 'silk', thirdFabric: 'net' },
  saree: { topStyle: 'sweetheart', bottomStyle: 'classic', thirdStyle: 'zari', topFabric: 'silk', bottomFabric: 'silk', thirdFabric: 'zari' },
  kurti: { topStyle: 'straight', bottomStyle: 'palazzo', thirdStyle: 'simple', topFabric: 'cotton', bottomFabric: 'cotton', thirdFabric: 'chiffon' },
};

const OCCASIONS = [
  { id: 'bridal', name: 'Wedding', emoji: '👰' }, { id: 'haldi', name: 'Haldi', emoji: '🌻' },
  { id: 'mehendi', name: 'Mehendi', emoji: '🌿' }, { id: 'sangeet', name: 'Party', emoji: '💃' },
  { id: 'reception', name: 'Reception', emoji: '✨' }, { id: 'festive', name: 'Festival', emoji: '🪔' },
  { id: 'daily', name: 'Daily Wear', emoji: '🌼' },
];
const MOODS = [
  { id: 'goddess', name: 'Royal & Grand', desc: 'Bold, heavy, rich', emoji: '👑' },
  { id: 'modern', name: 'Simple & Modern', desc: 'Light, chic, easy', emoji: '✨' },
  { id: 'sunshine', name: 'Bright & Happy', desc: 'Sunny, fun colours', emoji: '🌻' },
  { id: 'magic', name: 'Fresh & Green', desc: 'Dance-ready, lively', emoji: '🌿' },
  { id: 'cocktail', name: 'Stylish & Bold', desc: 'Sleek, modern look', emoji: '🍸' },
  { id: 'royal', name: 'Old & Classic', desc: 'Traditional, timeless', emoji: '💎' },
];
const EMB = [
  { id: 'zardosi', name: 'Zardosi', desc: 'Raised golden royal work' },
  { id: 'sequin', name: 'Sequins', desc: 'Shiny discs that sparkle' },
  { id: 'aari', name: 'Aari Work', desc: 'Fine chain-stitch handwork' },
  { id: 'thread', name: 'Thread Work', desc: 'Soft thread flowers' },
  { id: 'beads', name: 'Beads Work', desc: 'Colourful glass beads' },
  { id: 'marodi', name: 'Marodi Work', desc: 'Twisted metallic thread' },
  { id: 'mirror', name: 'Mirror Work', desc: 'Little mirrors that shine' },
  { id: 'mukesh', name: 'Mukesh Work', desc: 'Tiny metal dots all over' },
  { id: 'gota', name: 'Gota Work', desc: 'Gold ribbon patch work' },
  { id: 'vintage', name: 'Vintage Work', desc: 'Old-style antique mix' },
  { id: 'none', name: 'No Handwork', desc: 'Keep it plain & simple' },
];
// Luxury metallic thread colours — this is what makes it look expensive
const THREADS = [
  { id: 'gold', name: 'Gold', hex: '#D4AF37', g1: '#F4D77E', g2: '#B8902F' },
  { id: 'antique', name: 'Antique Gold', hex: '#BFA253', g1: '#D8C27E', g2: '#9C8238' },
  { id: 'silver', name: 'Silver', hex: '#C9CDD2', g1: '#EEF1F4', g2: '#9AA0A6' },
  { id: 'rosegold', name: 'Rose Gold', hex: '#D9A6A0', g1: '#F0C9C2', g2: '#B97F77' },
  { id: 'copper', name: 'Copper', hex: '#B87333', g1: '#E0A064', g2: '#8C5523' },
  { id: 'bronze', name: 'Bronze', hex: '#B0894F', g1: '#D2AD72', g2: '#856537' },
  { id: 'pearl', name: 'Pearl White', hex: '#ECE4D2', g1: '#FBF7EC', g2: '#CFC4AB' },
  { id: 'multi', name: 'Multi-Colour', hex: '#D6336C', g1: '#F06AA0', g2: '#7F3FBF' },
];
const threadHex = (id) => THREADS.find(t => t.id === id)?.hex || '#D4AF37';
const threadName = (id) => THREADS.find(t => t.id === id)?.name || '';
const embName = (id) => EMB.find(e => e.id === id)?.name || '';
const MEASURE = [
  { id: 'bust', label: 'Chest', tip: 'Wrap the tape around the fullest part of your chest. Keep it straight, not too tight. Breathe normally.' },
  { id: 'waist', label: 'Waist', tip: 'Find the thinnest part of your tummy, just above the belly button. Snug but comfy.' },
  { id: 'hips', label: 'Hips', tip: 'Measure around the widest part of your hips, about 8 inches below the waist. Feet together.' },
  { id: 'shoulder', label: 'Shoulder', tip: 'From one shoulder edge to the other, measured across the back.' },
  { id: 'length', label: 'Full Length', tip: 'From shoulder down to where you want the outfit to end. Wear your event shoes.' },
  { id: 'height', label: 'Your Height', tip: 'Stand straight without shoes. Measure floor to top of head.' },
];
const DEFAULT_GALLERY = [
  { id: 'd1', occasion: 'Wedding', type: 'lehenga', label: 'Crimson Royale', client: 'Priya · Mumbai', gradient: 'from-[#9B1B30] via-[#C77E8E] to-[#D4B998]', isDefault: true },
  { id: 'd2', occasion: 'Reception', type: 'saree', label: 'Midnight Bloom', client: 'Aisha · Delhi', gradient: 'from-[#1B2A4A] via-[#5B2C82] to-[#6D3B5E]', isDefault: true },
  { id: 'd3', occasion: 'Mehendi', type: 'lehenga', label: 'Green Garden', client: 'Riya · Surat', gradient: 'from-[#1F5F4A] via-[#9CCBA9] to-[#E8A317]', isDefault: true },
  { id: 'd4', occasion: 'Daily Wear', type: 'kurti', label: 'Rose Whisper', client: 'Meera · Pune', gradient: 'from-[#D4929C] via-[#E8B4B8] to-[#D4B998]', isDefault: true },
];
const REVIEWS = [
  { name: 'Ananya Sharma', location: 'Mumbai', outfit: 'Bridal Lehenga', rating: 5, text: 'I felt like a queen on my wedding day. The zardosi work was exactly the gold I picked, and the fit was perfect — no alterations needed. Pinky understood my dream better than I could explain it.', gradient: 'from-[#9B1B30] via-[#C77E8E] to-[#D4B998]' },
  { name: 'Fatima Sheikh', location: 'Hyderabad', outfit: 'Reception Saree', rating: 5, text: 'The fabric quality is beyond what I expected for a custom piece. Everyone at the reception asked where I got it. Delivered on time, beautifully packed.', gradient: 'from-[#1B2A4A] via-[#5B2C82] to-[#6D3B5E]' },
  { name: 'Riya Patel', location: 'Surat', outfit: 'Mehendi Lehenga', rating: 5, text: 'Choosing my own colours and seeing the design change felt magical. The green came out so fresh and the mirror work caught the light all evening. Thank you, Pinky!', gradient: 'from-[#1F5F4A] via-[#9CCBA9] to-[#E8A317]' },
  { name: 'Meera Nair', location: 'Pune', outfit: 'Festive Kurti Set', rating: 5, text: 'Comfortable, elegant and so well stitched. I have ordered three times now. It is rare to find handwork this fine with such honest service.', gradient: 'from-[#D4929C] via-[#E8B4B8] to-[#D4B998]' },
  { name: 'Harleen Kaur', location: 'Amritsar', outfit: 'Sangeet Lehenga', rating: 5, text: 'The gota and thread work was stunning in person. I sent my measurements over WhatsApp and they guided me kindly at every step. Felt truly personal.', gradient: 'from-[#722F37] via-[#C9938A] to-[#D4B998]' },
  { name: 'Sneha Reddy', location: 'Bengaluru', outfit: 'Cocktail Saree', rating: 5, text: 'Sophisticated and modern, exactly the look I wanted. The silver sequins were tasteful, never over the top. This is my go-to for every big occasion now.', gradient: 'from-[#2C3E66] via-[#74B3CE] to-[#D4B998]' },
];
const LAUNCH_STEPS = [
  { id: 'domain', title: 'Domain Bought' }, { id: 'whatsapp', title: 'Business WhatsApp Ready' },
  { id: 'photos', title: 'Upload Your Photos' }, { id: 'prices', title: 'Decide Your Prices' },
  { id: 'github', title: 'Make GitHub Account' }, { id: 'vercel', title: 'Make Vercel Account' },
  { id: 'developer', title: 'Hire Helper (1 hour)' }, { id: 'deploy', title: 'Put Website Online' },
  { id: 'dns', title: 'Connect Your Domain' }, { id: 'live', title: 'Website is LIVE! 🎉' },
];
const WA = '917073253654';

// ============================================================================
// SVG HELPERS
// ============================================================================
const NECK = {
  sweetheart: 'C 175 168 182 198 200 203 C 218 198 225 168 262 135',
  round: 'C 175 180 225 180 262 135',
  v: 'L 200 214 L 262 135',
  wide: 'L 166 150 L 234 150 L 262 135',
  high: 'L 180 140 L 220 140 L 262 135',
};
const neckBucket = (s) => ({ sweetheart: 'sweetheart', round: 'round', vneck: 'v', corset: 'sweetheart', cape: 'wide', crop: 'wide', offshoulder: 'wide', halter: 'v', highneck: 'high', backless: 'round', deepback: 'round', boat: 'wide', collar: 'high', sleeveless: 'round', elbow: 'round', fullsleeve: 'high' }[s] || 'round');
const blousePath = (s) => `M 138 135 ${NECK[neckBucket(s)]} L 278 200 L 270 272 L 130 272 L 122 200 Z`;
const SKIRT = {
  aline: 'M 148 305 L 240 305 L 350 720 L 50 720 Z',
  circular: 'M 148 305 L 240 305 C 322 380 372 580 384 720 L 16 720 C 28 580 78 380 148 305 Z',
  mermaid: 'M 152 305 L 240 305 L 246 510 C 262 580 312 660 332 720 L 68 720 C 88 660 138 580 154 510 Z',
  flared: 'M 158 305 L 235 305 C 282 400 342 600 362 720 L 38 720 C 58 600 118 400 158 305 Z',
  straight: 'M 158 305 L 240 305 L 250 720 L 150 720 Z',
};
const skirtBucket = (s) => ({ 'a-line': 'aline', circular: 'circular', ruffle: 'circular', mermaid: 'mermaid', trail: 'mermaid', flared: 'flared', panelled: 'flared', straight: 'straight' }[s] || 'aline');
const DUP = {
  'one-shoulder': 'M 125 145 C 90 200 75 320 100 420 C 140 460 220 470 280 440 C 290 380 270 280 245 195 C 230 175 220 155 215 145',
  cape: 'M 110 140 C 60 180 50 280 80 380 L 100 420 L 300 420 L 320 380 C 350 280 340 180 290 140 Z',
  sheer: 'M 130 150 C 100 220 95 340 130 410 C 200 425 270 420 280 400 C 285 320 270 220 240 155',
  heavy: 'M 115 142 C 80 200 70 340 110 440 L 140 460 L 270 455 L 295 430 C 320 320 310 200 280 145 Z',
};
const dupBucket = (s) => s === 'no-dupatta' ? null : DUP[{ 'one-shoulder': 'one-shoulder', 'front-pin': 'one-shoulder', cape: 'cape', 'both-shoulder': 'cape', sheer: 'sheer', double: 'heavy', heavy: 'heavy', simple: 'one-shoulder', printed: 'one-shoulder', bandhani: 'sheer', embroidered: 'heavy', shawl: 'cape' }[s] || 'one-shoulder'];

function EmbPattern({ type, id, color = '#D4AF37', density = 'medium' }) {
  if (!type || type === 'none') return null;
  const c = color;
  const op = { light: 0.5, medium: 0.78, heavy: 1 }[density] ?? 0.78;
  const inner = {
    zardosi: <><path d="M6 22 Q15 6 24 22 Q15 30 6 22" fill="none" stroke={c} strokeWidth="2" /><circle cx="15" cy="15" r="1.6" fill={c} /></>,
    sequin: <><circle cx="9" cy="9" r="3.4" fill={c} /><circle cx="7.7" cy="7.7" r="1" fill="#FFFFFF" opacity="0.7" /></>,
    aari: <><ellipse cx="8" cy="6" rx="3" ry="4.2" fill="none" stroke={c} strokeWidth="1.4" /><ellipse cx="8" cy="15" rx="3" ry="4.2" fill="none" stroke={c} strokeWidth="1.4" /></>,
    thread: <><g fill={c}><ellipse cx="13" cy="6" rx="2.2" ry="4" /><ellipse cx="13" cy="20" rx="2.2" ry="4" /><ellipse cx="6" cy="13" rx="4" ry="2.2" /><ellipse cx="20" cy="13" rx="4" ry="2.2" /></g><circle cx="13" cy="13" r="2" fill="#FFFFFF" opacity="0.5" /></>,
    beads: <><circle cx="4" cy="6" r="2" fill={c} /><circle cx="11" cy="10" r="2" fill={c} /><circle cx="17" cy="6" r="2" fill={c} /><circle cx="8" cy="16" r="2" fill={c} /><circle cx="16" cy="16" r="2" fill={c} /></>,
    marodi: <path d="M0 7 Q5.5 0 11 7 Q16.5 14 22 7" fill="none" stroke={c} strokeWidth="2" />,
    mirror: <><circle cx="12" cy="12" r="4.5" fill={c} opacity="0.4" /><circle cx="12" cy="12" r="4.5" fill="none" stroke={c} strokeWidth="1.6" /><circle cx="12" cy="12" r="1.6" fill="#FFFFFF" opacity="0.6" /></>,
    mukesh: <><circle cx="3" cy="3" r="1" fill={c} /><circle cx="10" cy="6" r="1" fill={c} /><circle cx="5" cy="10" r="1" fill={c} /><circle cx="11" cy="11" r="1" fill={c} /></>,
    gota: <><path d="M11 3 L19 11 L11 19 L3 11 Z" fill={c} opacity="0.65" /><path d="M11 3 L19 11 L11 19 L3 11 Z" fill="none" stroke={c} strokeWidth="1" /></>,
    vintage: <><path d="M6 20 Q14 6 22 20" fill="none" stroke={c} strokeWidth="1.4" /><circle cx="14" cy="22" r="1.4" fill={c} /><circle cx="6" cy="8" r="1" fill={c} /><circle cx="22" cy="8" r="1" fill={c} /></>,
  }[type];
  if (!inner) return null;
  const tile = { zardosi: [30, 30], sequin: [18, 18], aari: [16, 22], thread: [26, 26], beads: [20, 20], marodi: [22, 14], mirror: [24, 24], mukesh: [14, 14], gota: [22, 22], vintage: [28, 28] }[type] || [24, 24];
  return <pattern id={id} width={tile[0]} height={tile[1]} patternUnits="userSpaceOnUse"><g opacity={op}>{inner}</g></pattern>;
}
function EmbSwatch({ type, color, size = 72, radius = 14, density = 'heavy' }) {
  const pid = `sw-${type}-${String(color).replace('#', '')}-${size}-${density}`;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="block">
      <defs>
        <radialGradient id={`${pid}-bg`} cx="35%" cy="30%" r="80%"><stop offset="0%" stopColor="#3A2A22" /><stop offset="100%" stopColor="#1C1410" /></radialGradient>
        <EmbPattern type={type} id={pid} color={color} density={density} />
      </defs>
      <rect width={size} height={size} rx={radius} fill={`url(#${pid}-bg)`} />
      {type && type !== 'none' && <rect width={size} height={size} rx={radius} fill={`url(#${pid})`} />}
      <rect x="0.5" y="0.5" width={size - 1} height={size - 1} rx={radius} fill="none" stroke="rgba(255,255,255,0.12)" />
      {(!type || type === 'none') && <text x={size / 2} y={size / 2 + 4} textAnchor="middle" fontSize="11" fill="rgba(255,255,255,0.45)">Plain</text>}
    </svg>
  );
}
const Sheen = ({ d }) => <path d={d} fill="#FFFFFF" opacity="0.1" />;
const Body = () => (<>
  <ellipse cx="200" cy="85" rx="28" ry="32" fill="#E5C9A8" opacity="0.35" />
  <rect x="186" y="115" width="28" height="26" fill="#E5C9A8" opacity="0.35" />
  <ellipse cx="124" cy="172" rx="13" ry="17" fill="#E5C9A8" opacity="0.35" />
  <ellipse cx="276" cy="172" rx="13" ry="17" fill="#E5C9A8" opacity="0.35" />
</>);

function LehengaArt({ cfg, uid, detailed }) {
  const t = hexOf(cfg.topColor), b = hexOf(cfg.bottomColor), d = hexOf(cfg.thirdColor);
  const blouse = blousePath(cfg.topStyle), skirt = SKIRT[skirtBucket(cfg.bottomStyle)], dup = dupBucket(cfg.thirdStyle);
  const pid = detailed && cfg.embroidery !== 'none' ? `e-${uid}` : null;
  const heavy = ['heavy', 'double'].includes(cfg.thirdStyle);
  return (
    <svg viewBox="0 0 400 800" className="w-full h-full max-w-md mx-auto">
      <defs><EmbPattern type={pid ? cfg.embroidery : null} id={pid || 'x'} color={threadHex(cfg.embColor)} density={cfg.embDensity} /></defs>
      <ellipse cx="200" cy="735" rx="160" ry="13" fill="#000" opacity="0.08" /><Body />
      <rect x="162" y="270" width="76" height="40" fill="#E5C9A8" opacity="0.3" />
      {dup && <><path d={dup} fill={d} opacity="0.85" style={{ transition: 'all .5s ease' }} /><path d={dup} fill="none" stroke="#FFD700" strokeWidth={heavy ? 3 : 1.5} opacity="0.6" /></>}
      <path d={skirt} fill={b} style={{ transition: 'all .5s cubic-bezier(.4,0,.2,1)' }} />{pid && <path d={skirt} fill={`url(#${pid})`} />}<Sheen d={skirt} />
      <path d={blouse} fill={t} style={{ transition: 'all .5s ease' }} />{pid && <path d={blouse} fill={`url(#${pid})`} />}
      <path d="M 175 138 Q 200 150 225 138" fill="none" stroke="#FFD700" strokeWidth="1.5" opacity="0.65" /><circle cx="200" cy="148" r="2" fill="#FFD700" />
    </svg>
  );
}
function SareeArt({ cfg, uid, detailed }) {
  const t = hexOf(cfg.topColor), b = hexOf(cfg.bottomColor), brd = hexOf(cfg.thirdColor);
  const blouse = blousePath(cfg.topStyle);
  const pid = detailed && cfg.embroidery !== 'none' ? `e-${uid}` : null;
  const wide = ['lehenga-drape', 'mermaid-drape'].includes(cfg.bottomStyle);
  const right = ['gujarati', 'seedha'].includes(cfg.bottomStyle);
  const heavyP = ['heavy-pallu', 'scalloped'].includes(cfg.thirdStyle);
  const lower = wide ? 'M 150 300 L 250 300 C 300 420 330 600 345 720 L 55 720 C 70 600 100 420 150 300 Z' : 'M 152 300 L 248 300 L 292 720 L 108 720 Z';
  const pL = heavyP ? 'M 130 138 C 95 215 120 290 175 325 L 255 350 C 262 480 252 600 248 660 L 205 660 C 200 540 195 410 172 335 C 145 290 130 215 120 150 Z' : 'M 134 138 C 108 210 128 282 176 322 L 250 345 C 256 470 248 560 246 600 L 218 600 C 214 480 206 390 178 332 C 150 288 136 214 128 150 Z';
  const pR = pL.replace(/\d+(\.\d+)?/g, (m) => (400 - parseFloat(m)).toFixed(0));
  const pallu = right ? pR : pL;
  return (
    <svg viewBox="0 0 400 800" className="w-full h-full max-w-md mx-auto">
      <defs><EmbPattern type={pid ? cfg.embroidery : null} id={pid || 'x'} color={threadHex(cfg.embColor)} density={cfg.embDensity} /></defs>
      <ellipse cx="200" cy="735" rx="150" ry="13" fill="#000" opacity="0.08" /><Body />
      <rect x="166" y="268" width="68" height="42" fill="#E5C9A8" opacity="0.3" />
      <path d={lower} fill={b} style={{ transition: 'all .5s ease' }} />{pid && <path d={lower} fill={`url(#${pid})`} />}
      <g stroke={brd} strokeWidth="1" opacity="0.3"><path d="M 190 320 L 188 715" fill="none" /><path d="M 200 320 L 200 715" fill="none" /><path d="M 210 320 L 212 715" fill="none" /></g>
      <Sheen d={lower} />
      <path d={pallu} fill={b} opacity="0.9" style={{ transition: 'all .5s ease' }} />{pid && <path d={pallu} fill={`url(#${pid})`} />}<path d={pallu} fill="none" stroke={brd} strokeWidth={heavyP ? 4 : 2.5} opacity="0.85" />
      <path d={blouse} fill={t} style={{ transition: 'all .5s ease' }} />{pid && <path d={blouse} fill={`url(#${pid})`} />}<circle cx="200" cy="148" r="2" fill="#FFD700" />
    </svg>
  );
}
const KTOP = {
  straight: 'M 138 135 §N§ L 280 205 L 270 495 L 130 495 L 120 205 Z',
  'a-line': 'M 138 135 §N§ L 278 205 L 302 500 L 98 500 L 122 205 Z',
  flared: 'M 138 135 §N§ L 276 205 L 322 520 L 78 520 L 124 205 Z',
  highlow: 'M 138 135 §N§ L 280 205 L 274 430 Q 200 398 126 430 L 120 205 Z',
  peplum: 'M 138 135 §N§ L 274 205 C 272 285 292 355 302 380 L 98 380 C 108 355 128 285 126 205 Z',
  angrakha: 'M 138 135 §N§ L 280 205 L 270 500 L 130 500 L 120 205 Z',
  frontslit: 'M 138 135 §N§ L 280 205 L 272 500 L 208 500 L 200 365 L 192 500 L 128 500 L 120 205 Z',
  asymmetric: 'M 138 135 §N§ L 280 205 L 304 515 L 112 470 L 122 205 Z',
};
const kurtiTop = (s) => (KTOP[s] || KTOP.straight).replace('§N§', NECK[neckBucket(s)]);
const kurtiBottom = (s) => ({
  palazzo: { legs: ['M 158 305 L 200 305 L 188 720 L 108 720 Z', 'M 200 305 L 242 305 L 292 720 L 212 720 Z'] },
  sharara: { legs: ['M 162 305 L 200 305 L 202 510 L 250 720 L 100 720 L 158 510 Z', 'M 200 305 L 238 305 L 242 510 L 300 720 L 150 720 L 198 510 Z'] },
  patiala: { path: 'M 158 305 L 242 305 C 270 420 268 560 250 660 L 250 720 L 150 720 L 150 660 C 132 560 130 420 158 305 Z' },
  skirt: { path: 'M 158 305 L 242 305 L 320 720 L 80 720 Z' },
  'dhoti-pant': { path: 'M 158 305 L 242 305 C 260 430 250 540 240 600 L 250 720 L 210 720 L 200 600 L 190 720 L 150 720 L 160 600 C 150 540 140 430 158 305 Z' },
}[s] || { legs: ['M 165 305 L 200 305 L 194 720 L 168 720 Z', 'M 200 305 L 235 305 L 232 720 L 206 720 Z'] });
function KurtiArt({ cfg, uid, detailed }) {
  const t = hexOf(cfg.topColor), b = hexOf(cfg.bottomColor), d = hexOf(cfg.thirdColor);
  const top = kurtiTop(cfg.topStyle), bottom = kurtiBottom(cfg.bottomStyle);
  const pid = detailed && cfg.embroidery !== 'none' ? `e-${uid}` : null;
  const showDup = cfg.thirdStyle !== 'no-dupatta';
  const dupPath = 'M 132 142 C 116 255 120 405 140 525 L 166 525 C 148 405 150 255 162 142 Z';
  return (
    <svg viewBox="0 0 400 800" className="w-full h-full max-w-md mx-auto">
      <defs><EmbPattern type={pid ? cfg.embroidery : null} id={pid || 'x'} color={threadHex(cfg.embColor)} density={cfg.embDensity} /></defs>
      <ellipse cx="200" cy="735" rx="150" ry="13" fill="#000" opacity="0.08" /><Body />
      {bottom.legs ? bottom.legs.map((lp, i) => <path key={i} d={lp} fill={b} style={{ transition: 'all .5s ease' }} />) : <path d={bottom.path} fill={b} style={{ transition: 'all .5s ease' }} />}
      <Sheen d={bottom.path || bottom.legs[0]} />
      <path d={top} fill={t} style={{ transition: 'all .5s ease' }} />{pid && <path d={top} fill={`url(#${pid})`} />}
      {cfg.topStyle === 'angrakha' && <path d="M 200 150 L 130 500" stroke="#FFD700" strokeWidth="1.5" opacity="0.5" fill="none" />}
      {showDup && <><path d={dupPath} fill={d} opacity="0.85" style={{ transition: 'all .5s ease' }} /><path d={dupPath} fill="none" stroke="#FFD700" strokeWidth="1.5" opacity="0.55" /></>}
      <circle cx="200" cy="148" r="2" fill="#FFD700" />
    </svg>
  );
}
function OutfitArt({ cfg, uid = 'main', detailed = false }) {
  if (cfg.productType === 'saree') return <SareeArt cfg={cfg} uid={uid} detailed={detailed} />;
  if (cfg.productType === 'kurti') return <KurtiArt cfg={cfg} uid={uid} detailed={detailed} />;
  return <LehengaArt cfg={cfg} uid={uid} detailed={detailed} />;
}

function describe(cfg) {
  const p = PRODUCTS[cfg.productType];
  const f = (layer, key) => p.layers[layer].styles.find(s => s.id === cfg[key])?.name;
  return `${OCCASIONS.find(o => o.id === cfg.occasion)?.name} ${p.name}\n• ${p.layers.top.label}: ${f('top', 'topStyle')} — ${nameOf(cfg.topColor)} ${fabName(cfg.productType, 'top', cfg.topFabric)}\n• ${p.layers.bottom.label}: ${f('bottom', 'bottomStyle')} — ${nameOf(cfg.bottomColor)} ${fabName(cfg.productType, 'bottom', cfg.bottomFabric)}\n• ${p.layers.third.label}: ${f('third', 'thirdStyle')} — ${nameOf(cfg.thirdColor)} ${fabName(cfg.productType, 'third', cfg.thirdFabric)}\n• Handwork: ${EMB.find(e => e.id === cfg.embroidery)?.name}${cfg.embroidery !== 'none' ? ` (${cfg.embDensity} work)` : ''}`;
}
function enquiryURL(items) {
  const blocks = items.map((it, i) => `*Design ${i + 1}*\n${describe(it.cfg || it)}`).join('\n\n');
  return `https://wa.me/${WA}?text=${encodeURIComponent(`Hello Pinky! 🌸\nI designed ${items.length} outfit(s) on the Streethva website:\n\n${blocks}\n\nPlease share price and details. Thank you!`)}`;
}

// ============================================================================
// MAIN APP
// ============================================================================
export default function StreethvaApp() {
  const [config, setConfig] = useState({ productType: 'lehenga', occasion: 'bridal', mood: 'goddess', topStyle: 'sweetheart', bottomStyle: 'a-line', thirdStyle: 'one-shoulder', topColor: 'crimson', bottomColor: 'crimson', thirdColor: 'gold', topFabric: 'silk', bottomFabric: 'silk', thirdFabric: 'net', embroidery: 'zardosi', embColor: 'gold', embDensity: 'medium' });
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [measureOpen, setMeasureOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);
  const [galleryDetail, setGalleryDetail] = useState(null);
  const [blessingCfg, setBlessingCfg] = useState(null);
  const [photoOpen, setPhotoOpen] = useState(false);
  const [launchOpen, setLaunchOpen] = useState(false);
  const [activeLayer, setActiveLayer] = useState('top');
  const [showAllColors, setShowAllColors] = useState(false);

  const [photos, setPhotos] = useState(() => { try { return JSON.parse(localStorage.getItem('sv_photos')) || []; } catch { return []; } });
  const [launch, setLaunch] = useState(() => { try { return JSON.parse(localStorage.getItem('sv_launch')) || {}; } catch { return {}; } });
  useEffect(() => { try { localStorage.setItem('sv_photos', JSON.stringify(photos)); } catch {} }, [photos]);
  useEffect(() => { try { localStorage.setItem('sv_launch', JSON.stringify(launch)); } catch {} }, [launch]);

  const product = PRODUCTS[config.productType];
  const layer = product.layers[activeLayer];
  const [galleryFilter, setGalleryFilter] = useState('all');
  const allGallery = useMemo(() => photos.length >= 4 ? photos : [...photos, ...DEFAULT_GALLERY.slice(0, 4 - photos.length)], [photos]);
  const gallery = galleryFilter === 'all' ? allGallery : allGallery.filter(g => g.type === galleryFilter);
  const done = Object.values(launch).filter(Boolean).length;

  const update = (k, v) => setConfig(p => ({ ...p, [k]: v }));
  const switchProduct = (id) => { setConfig(p => ({ ...p, productType: id, ...PRODUCT_DEFAULTS[id] })); setActiveLayer('top'); };
  const applyMood = (mood) => {
    const c = { goddess: { topColor: 'crimson', bottomColor: 'crimson', thirdColor: 'gold', fabric: 'silk', embroidery: 'zardosi' }, modern: { topColor: 'blush', bottomColor: 'rose', thirdColor: 'champagne', fabric: 'georgette', embroidery: 'aari' }, sunshine: { topColor: 'marigold', bottomColor: 'sunshine', thirdColor: 'ivory', fabric: 'georgette', embroidery: 'gota' }, magic: { topColor: 'emerald', bottomColor: 'emerald', thirdColor: 'gold', fabric: 'georgette', embroidery: 'thread' }, cocktail: { topColor: 'royal-blue', bottomColor: 'navy', thirdColor: 'champagne', fabric: 'silk', embroidery: 'sequin' }, royal: { topColor: 'maroon', bottomColor: 'maroon', thirdColor: 'gold', fabric: 'velvet', embroidery: 'zardosi' } }[mood];
    const pickFab = (lk) => { const list = product.layers[lk].fabrics; return list.find(f => f.id === c.fabric) ? c.fabric : config[`${lk}Fabric`]; };
    setConfig(p => ({ ...p, mood, ...c, topFabric: pickFab('top'), bottomFabric: pickFab('bottom'), thirdFabric: pickFab('third') }));
  };
  const addToCart = () => { setCart(p => [...p, { id: Date.now(), cfg: { ...config } }]); setCartOpen(true); };

  return (
    <div className="min-h-screen bg-[#ECE6DD] text-[#2B2420]" style={{ fontFamily: '"Poppins",system-ui,sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Poppins:wght@300;400;500;600&family=Mukta:wght@400;500;600;700&display=swap');
        .fd{font-family:'Cormorant Garamond',serif}
        .vf{font-family:'Mukta',sans-serif}
        @keyframes fi{from{opacity:0}to{opacity:1}}@keyframes sr{from{transform:translateX(100%)}to{transform:translateX(0)}}@keyframes su{from{transform:translateY(30px);opacity:0}to{transform:translateY(0);opacity:1}}@keyframes pr{0%{transform:scale(.8);opacity:1}100%{transform:scale(2.5);opacity:0}}
        .afi{animation:fi .4s ease forwards}.asr{animation:sr .4s cubic-bezier(.4,0,.2,1) forwards}.asu{animation:su .5s cubic-bezier(.4,0,.2,1) forwards}.apr{animation:pr 1.5s ease-out infinite}.afade{animation:fi .9s ease forwards}.arise{animation:su .8s cubic-bezier(.22,1,.36,1) forwards}
        .sb::-webkit-scrollbar{display:none}.sb{-ms-overflow-style:none;scrollbar-width:none}
      `}</style>

      {/* ADMIN BAR */}
      <div className="bg-[#2B2018] text-[#ECE6DD] text-xs">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[#C9A961]"><Sparkles className="w-3 h-3" strokeWidth={2} /><span className="hidden sm:inline font-medium">Pinky&apos;s Tools</span></div>
          <div className="flex items-center gap-2">
            <button onClick={() => setPhotoOpen(true)} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20"><Camera className="w-3 h-3" strokeWidth={2} /><span>My Photos {photos.length > 0 && `(${photos.length})`}</span></button>
            <button onClick={() => setLaunchOpen(true)} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#9B4A5A] to-[#C07686]"><Rocket className="w-3 h-3" strokeWidth={2} /><span>Launch Hub ({done}/10)</span></button>
          </div>
        </div>
      </div>

      {/* NAV */}
      <nav className="border-b border-[#D4C2AE] bg-[#ECE6DD]/95 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#C58997] via-[#9B4A5A] to-[#7A3848] flex items-center justify-center shadow-md"><span className="fd text-[#EBCB7E] text-2xl italic font-semibold">S</span></div>
            <div><h1 className="fd text-2xl md:text-3xl text-[#2B2420] leading-none italic">Streethva</h1><p className="text-[10px] tracking-[0.15em] text-[#9B4A5A] mt-0.5 uppercase">by Pinky Jirawla</p></div>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setVoiceOpen(true)} className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-gradient-to-r from-[#D9B85F] to-[#B08D3A] text-white text-xs font-semibold shadow-md ring-1 ring-[#B08D3A]/30"><Mic className="w-3.5 h-3.5 text-[#1A1714]" strokeWidth={2.2} /><span className="hidden sm:inline">Just Speak</span></button>
            <a href={`tel:+${WA}`} className="hidden md:block text-[#6E6058]"><Phone className="w-5 h-5" strokeWidth={1.8} /></a>
            <button onClick={() => setCartOpen(true)} className="relative"><ShoppingBag className="w-5 h-5 text-[#6E6058]" strokeWidth={1.5} />{cart.length > 0 && <span className="absolute -top-2 -right-2 bg-[#9B4A5A] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-medium">{cart.length}</span>}</button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16 text-center relative overflow-hidden">
        <div className="absolute top-8 left-8 text-[110px] text-[#EDE6DC] opacity-50 fd italic hidden lg:block">✿</div>
        <div className="absolute bottom-8 right-8 text-[110px] text-[#EDE6DC] opacity-50 fd italic hidden lg:block">❀</div>
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#D4C2AE] mb-5"><Sparkles className="w-3.5 h-3.5 text-[#9B4A5A]" strokeWidth={2} /><span className="text-xs text-[#6E6058] font-medium tracking-wide">Designed by You · Stitched by Us</span></div>
        <h2 className="fd text-4xl md:text-7xl font-medium leading-[1.05] text-[#2B2420]">Where Every Stitch<br /><em className="italic bg-gradient-to-r from-[#9B4A5A] via-[#C07686] to-[#B8915A] bg-clip-text text-transparent">Tells Your Story</em></h2>
        <p className="text-[#6E6058] max-w-2xl mx-auto leading-relaxed text-base md:text-lg mt-5">Choose every detail — style, colour and cloth. Each outfit is hand-stitched to your exact size and delivered to your door in 21 days.</p>
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 mt-6 text-xs md:text-sm">
          <span className="flex items-center gap-1.5 text-[#6E6058]"><Check className="w-4 h-4 text-[#1F5F4A]" strokeWidth={2.5} />Free Home Delivery</span>
          <span className="flex items-center gap-1.5 text-[#6E6058]"><Check className="w-4 h-4 text-[#1F5F4A]" strokeWidth={2.5} />Cash on Delivery</span>
          <span className="flex items-center gap-1.5 text-[#6E6058]"><Check className="w-4 h-4 text-[#1F5F4A]" strokeWidth={2.5} />Made to Your Size</span>
        </div>
      </section>

      {/* PRODUCT TYPE */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-6">
        <div className="text-center mb-5"><h3 className="fd text-2xl md:text-3xl text-[#2B2420]">What do you want to make?</h3></div>
        <div className="grid grid-cols-3 gap-2 md:gap-3 max-w-2xl mx-auto">
          {Object.values(PRODUCTS).map(p => (
            <button key={p.id} onClick={() => switchProduct(p.id)} className={`p-4 md:p-5 rounded-2xl text-center transition-all border-2 ${config.productType === p.id ? 'border-[#9B4A5A] bg-white shadow-lg scale-105' : 'border-transparent bg-white/60 hover:bg-white'}`}>
              <div className="text-3xl md:text-4xl mb-1">{p.emoji}</div><div className="text-sm font-medium text-[#2B2420]">{p.name}</div><div className="text-[10px] text-[#9C8E82] mt-0.5 hidden md:block">{p.desc}</div>
            </button>
          ))}
        </div>
      </section>

      {/* OCCASION */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pb-8">
        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 sb -mx-4 px-4 md:mx-0 md:px-0 md:justify-center">
          {OCCASIONS.map(o => (
            <button key={o.id} onClick={() => update('occasion', o.id)} className={`flex-shrink-0 px-4 py-2.5 rounded-full transition-all flex items-center gap-2 ${config.occasion === o.id ? 'bg-[#2B2420] text-[#ECE6DD] shadow-md' : 'bg-white text-[#6E6058] border border-[#D4C2AE]'}`}><span className="text-lg">{o.emoji}</span><span className="text-sm font-medium">{o.name}</span></button>
          ))}
        </div>
      </section>

      {/* FEELING PICKER */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        <div className="bg-[#2B2018] rounded-3xl p-6 md:p-10 text-[#ECE6DD]">
          <div className="flex items-center gap-2 text-xs text-[#C9A961] mb-2"><Sparkles className="w-3.5 h-3.5" strokeWidth={2} /><span className="tracking-wide font-medium">Easy Way · Pick by Feeling</span></div>
          <h3 className="fd text-3xl md:text-5xl mb-2">Not sure what to pick?</h3>
          <p className="text-[#C9A961] mb-6 text-sm md:text-base">Just choose a feeling — we&apos;ll design it for you ✨</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {MOODS.map(m => (
              <button key={m.id} onClick={() => applyMood(m.id)} className={`p-4 rounded-2xl text-left transition-all ${config.mood === m.id ? 'bg-gradient-to-br from-[#C9A961] to-[#9B7A3F] text-[#2B2018] shadow-xl scale-105' : 'bg-white/10 hover:bg-white/20'}`}>
                <div className="text-3xl mb-2">{m.emoji}</div><div className="fd text-lg leading-tight">{m.name}</div><div className={`text-[10px] md:text-xs mt-1 ${config.mood === m.id ? 'text-[#2B2018]/70' : 'text-[#C9A961]'}`}>{m.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 my-2"><div className="h-px bg-gradient-to-r from-transparent via-[#C9A961] to-transparent opacity-70" /></div>

      {/* BUILDER */}
      <section className="max-w-7xl mx-auto my-6 px-5 md:px-10 py-10 bg-white rounded-[28px] border border-[#E4D5C3] shadow-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9B4A5A]/10 text-[#9B4A5A] text-xs font-medium mb-2"><Layers className="w-3.5 h-3.5" strokeWidth={2} />Easy Steps · Build It Yourself</div>
          <h3 className="fd text-3xl md:text-5xl text-[#2B2420]">Make It Piece by Piece</h3>
          <p className="text-[#6E6058] mt-2 max-w-xl mx-auto">Pick your {product.layers.top.label.toLowerCase()}, {product.layers.bottom.label.toLowerCase()} and {product.layers.third.label.toLowerCase()} one by one. Watch it change live.</p>
        </div>
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6 lg:gap-10 items-start">
          {/* VISUAL */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-24">
            <div className="relative bg-gradient-to-b from-[#F4EFE8] to-[#EDE6DC] aspect-[3/4] overflow-hidden rounded-3xl shadow-xl border border-[#D4C2AE]">
              <div className="absolute top-4 left-4 z-10"><div className="text-[10px] tracking-[0.3em] uppercase text-[#9B4A5A]">Your Outfit</div><div className="fd text-xl italic text-[#2B2420] mt-0.5">{OCCASIONS.find(o => o.id === config.occasion)?.name} {product.name}</div></div>
              <div className="absolute inset-0 flex items-center justify-center p-4"><OutfitArt cfg={config} uid="main" detailed /></div>
            </div>
            {/* Easy-to-understand summary: big colour circles + simple names */}
            <div className="mt-4 bg-white rounded-2xl p-4 border border-[#D4C2AE] shadow-sm">
              <div className="text-center fd text-2xl text-[#2B2420]">Your {OCCASIONS.find(o => o.id === config.occasion)?.name} {product.name}</div>
              <div className="text-center text-xs text-[#9C8E82] mb-3">This is what you have chosen 👇</div>
              {[
                { emoji: product.layers.top.emoji, label: product.layers.top.label, color: config.topColor, style: product.layers.top.styles.find(s => s.id === config.topStyle)?.name },
                { emoji: product.layers.bottom.emoji, label: product.layers.bottom.label, color: config.bottomColor, style: product.layers.bottom.styles.find(s => s.id === config.bottomStyle)?.name },
                { emoji: product.layers.third.emoji, label: product.layers.third.label, color: config.thirdColor, style: product.layers.third.styles.find(s => s.id === config.thirdStyle)?.name },
              ].map(row => (
                <div key={row.label} className="flex items-center gap-3 py-2.5 border-b border-[#F0E7DD] last:border-0">
                  <div className="w-12 h-12 rounded-full border-2 border-white shadow-md flex-shrink-0" style={{ backgroundColor: hexOf(row.color) }} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[#2B2420] font-semibold text-base">{row.emoji} {row.label}</div>
                    <div className="text-sm text-[#6E6058]"><span className="text-[#9B4A5A] font-medium">{nameOf(row.color)}</span> · {row.style}</div>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 pt-2.5 mt-1 border-t-2 border-dashed border-[#EAD8CC]">
                <div className="w-12 h-12 rounded-full bg-[#FBF1EE] border-2 border-white shadow-md flex-shrink-0 flex items-center justify-center text-2xl">✨</div>
                <div className="flex-1 min-w-0">
                  <div className="text-[#2B2420] font-semibold text-base">✨ Handwork</div>
                  <div className="text-sm text-[#6E6058]">{embName(config.embroidery)}{config.embroidery !== 'none' ? ` · ${config.embDensity === 'heavy' ? 'Full work' : config.embDensity === 'light' ? 'Light work' : 'Balanced'}` : ''}</div>
                </div>
              </div>
            </div>
            <div className="mt-3 bg-white rounded-xl p-3.5 text-sm text-[#6E6058] border border-[#D4C2AE]"><p className="flex items-start gap-2"><Info className="w-4 h-4 text-[#9B4A5A] flex-shrink-0 mt-0.5" strokeWidth={2} /><span><strong className="text-[#2B2420]">It changes as you choose:</strong> pick a style or colour on the left and your outfit here updates right away.</span></p></div>
          </div>
          {/* CONTROLS */}
          <div className="order-2 lg:order-1">
            <div className="bg-white rounded-2xl p-2 shadow-sm border border-[#D4C2AE] mb-5 grid grid-cols-3 gap-1">
              {['top', 'bottom', 'third'].map((lk, i) => (
                <button key={lk} onClick={() => setActiveLayer(lk)} className={`py-3 rounded-xl text-sm font-medium transition-all ${activeLayer === lk ? 'bg-gradient-to-r from-[#9B4A5A] to-[#C07686] text-white shadow' : 'text-[#6E6058] hover:bg-[#F4EFE8]'}`}>
                  <div className="text-[10px] opacity-75">Step {i + 1}</div><div>{product.layers[lk].emoji} {product.layers[lk].label}</div>
                </button>
              ))}
            </div>
            <div className="space-y-5 afi" key={activeLayer}>
              <div>
                <p className="text-xs text-[#9B4A5A] font-medium mb-2 tracking-wide uppercase">{layer.emoji} {layer.label} Style</p>
                <div className="grid grid-cols-2 gap-2">
                  {layer.styles.map(s => (
                    <button key={s.id} onClick={() => update(`${activeLayer}Style`, s.id)} className={`p-3 text-left rounded-xl border-2 transition-all ${config[`${activeLayer}Style`] === s.id ? 'border-[#9B4A5A] bg-[#FBF1EE] shadow-md' : 'border-[#D4C2AE] bg-white hover:border-[#C58997]'}`}>
                      <div className="fd text-lg text-[#2B2420] leading-tight">{s.name}</div>
                      {config[`${activeLayer}Style`] === s.id && <div className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#9B4A5A] font-medium"><Check className="w-3 h-3" strokeWidth={2.5} />Picked</div>}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs text-[#9B4A5A] font-medium mb-2 tracking-wide uppercase">🎨 {layer.colorLabel} <span className="text-[#9C8E82] normal-case">· {showAllColors ? `all ${COLORS.length} shades` : 'popular shades'}</span></p>
                <div className={`grid grid-cols-7 sm:grid-cols-9 gap-2 p-1 rounded-xl border border-[#D4C2AE] bg-white ${showAllColors ? 'max-h-56 overflow-y-auto' : ''}`}>
                  {(showAllColors ? COLORS : COLORS.filter(c => POPULAR_COLORS.includes(c.id) || c.id === config[`${activeLayer}Color`])).map(c => (
                    <button key={c.id} onClick={() => update(`${activeLayer}Color`, c.id)} className="group" title={c.name}>
                      <div className={`aspect-square w-full rounded-lg transition-all border-2 ${config[`${activeLayer}Color`] === c.id ? 'border-[#2B2420] scale-90 shadow-md' : 'border-white shadow group-hover:border-[#C58997]'}`} style={{ backgroundColor: c.hex }}>
                        {config[`${activeLayer}Color`] === c.id && <div className="w-full h-full flex items-center justify-center"><Check className="w-3.5 h-3.5 text-white drop-shadow" strokeWidth={3} /></div>}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2 gap-2">
                  <p className="text-xs text-[#9C8E82]">Selected: <span className="text-[#2B2420] font-medium">{nameOf(config[`${activeLayer}Color`])}</span></p>
                  <button onClick={() => setShowAllColors(v => !v)} className="text-xs font-semibold text-[#9B4A5A] hover:underline whitespace-nowrap">{showAllColors ? '↑ Show less' : `See all ${COLORS.length} colours →`}</button>
                </div>
              </div>
              {layer.fabrics && (
                <div>
                  <p className="text-xs text-[#9B4A5A] font-medium mb-2 tracking-wide uppercase">🧵 {layer.fabricLabel || 'Cloth Type'}</p>
                  <div className="space-y-2">
                    {layer.fabrics.map(f => (
                      <button key={f.id} onClick={() => update(`${activeLayer}Fabric`, f.id)} className={`w-full p-3 text-left rounded-xl border-2 flex justify-between items-center transition ${config[`${activeLayer}Fabric`] === f.id ? 'border-[#9B4A5A] bg-[#FBF1EE] shadow-md' : 'border-[#D4C2AE] bg-white hover:border-[#C58997]'}`}>
                        <div><div className="fd text-lg text-[#2B2420]">{f.name}</div><div className="text-xs text-[#6E6058]">{f.note}</div></div>
                        {config[`${activeLayer}Fabric`] === f.id && <div className="w-6 h-6 rounded-full bg-[#9B4A5A] flex items-center justify-center"><Check className="w-4 h-4 text-white" strokeWidth={2.5} /></div>}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="mt-6 pt-5 border-t-2 border-dashed border-[#D4C2AE]">
              <div className="bg-gradient-to-br from-[#FBF1EE] to-[#F4EFE8] rounded-2xl p-5 mb-3 border border-[#D4C2AE]">
                <div className="text-xs text-[#9B4A5A] mb-2 tracking-wide uppercase font-medium">Your Design</div>
                <div className="space-y-1.5 text-sm text-[#2B2420]">
                  <div className="flex justify-between gap-3"><span className="text-[#6E6058]">{product.layers.top.label}</span><span className="font-medium text-right">{product.layers.top.styles.find(s => s.id === config.topStyle)?.name} · {fabName(config.productType, 'top', config.topFabric)}</span></div>
                  <div className="flex justify-between gap-3"><span className="text-[#6E6058]">{product.layers.bottom.label}</span><span className="font-medium text-right">{product.layers.bottom.styles.find(s => s.id === config.bottomStyle)?.name} · {fabName(config.productType, 'bottom', config.bottomFabric)}</span></div>
                  <div className="flex justify-between gap-3"><span className="text-[#6E6058]">{product.layers.third.label}</span><span className="font-medium text-right">{product.layers.third.styles.find(s => s.id === config.thirdStyle)?.name} · {fabName(config.productType, 'third', config.thirdFabric)}</span></div>
                  <div className="flex justify-between gap-3"><span className="text-[#6E6058]">Handwork</span><span className="font-medium text-right">{embName(config.embroidery)}{config.embroidery !== 'none' ? `` : ''}</span></div>
                </div>
              </div>
              <button onClick={() => setMeasureOpen(true)} className="w-full mb-3 py-3.5 rounded-xl border-2 border-[#1A1714] bg-white text-[#1A1714] font-semibold hover:bg-[#F3ECE4] transition flex items-center justify-center gap-2"><Ruler className="w-5 h-5" strokeWidth={1.8} />Add Your Measurements</button>
              <button onClick={addToCart} className="w-full py-4 rounded-xl bg-gradient-to-r from-[#9B4A5A] to-[#BE5E72] text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-2"><ShoppingBag className="w-5 h-5" strokeWidth={2} />Save This Design</button>
              <a href={enquiryURL([config])} target="_blank" rel="noreferrer" className="w-full mt-2 py-4 rounded-xl bg-[#1EA94F] text-white font-semibold text-lg shadow-lg flex items-center justify-center gap-2"><MessageCircle className="w-5 h-5" strokeWidth={2} />Enquire on WhatsApp</a>
              <button onClick={() => setBlessingCfg(config)} className="w-full mt-2.5 py-3.5 rounded-xl border-2 border-[#9B4A5A] bg-white text-[#9B4A5A] font-semibold flex items-center justify-center gap-2 hover:bg-[#FBF1EE] transition">💕 Ask Your Loved Ones First</button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 my-2"><div className="h-px bg-gradient-to-r from-transparent via-[#C9A961] to-transparent opacity-70" /></div>

      {/* GALLERY */}
      <section className="max-w-7xl mx-auto my-6 px-5 md:px-10 py-10 bg-[#FDF6F3] rounded-[28px] border border-[#EAD3CE] shadow-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#9B4A5A]/10 text-[#9B4A5A] text-xs font-medium mb-2"><Camera className="w-3.5 h-3.5" strokeWidth={2} />{photos.length > 0 ? `${photos.length} Real Photos` : 'Our Work'}</div>
          <h3 className="fd text-3xl md:text-5xl text-[#2B2420]">Happy Customers of <em className="italic text-[#9B4A5A]">Pinky</em></h3>
          {photos.length === 0 && <button onClick={() => setPhotoOpen(true)} className="mt-3 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2B2420] text-[#ECE6DD] text-sm font-medium"><Upload className="w-4 h-4" strokeWidth={2} />Upload Your First Photo</button>}
        </div>
        <div className="flex gap-2 overflow-x-auto pb-3 mb-5 sb -mx-4 px-4 md:mx-0 md:px-0 md:justify-center">
          {['all', ...Object.keys(PRODUCTS)].map(f => (<button key={f} onClick={() => setGalleryFilter(f)} className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium capitalize transition ${galleryFilter === f ? 'bg-[#2B2420] text-[#ECE6DD]' : 'bg-white text-[#6E6058] border border-[#D4C2AE]'}`}>{f === 'all' ? 'All' : PRODUCTS[f].name}</button>))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          {gallery.map(item => (
            <button key={item.id} onClick={() => setGalleryDetail(item)} className="group relative aspect-[3/4] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all">
              {item.image ? <img src={item.image} alt={item.label} className="absolute inset-0 w-full h-full object-cover" /> : (<div className={`absolute inset-0 bg-gradient-to-br ${item.gradient}`}><svg viewBox="0 0 100 130" className="absolute inset-0 w-full h-full p-6 opacity-90"><path d="M 40 20 Q 50 30 60 20 L 65 30 L 70 50 L 85 120 L 15 120 L 30 50 L 35 30 Z" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" /></svg></div>)}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3 text-white"><div className="text-[10px] tracking-wide uppercase opacity-75">{item.occasion} · {item.type}</div><div className="fd text-lg leading-tight mt-0.5">{item.label}</div><div className="text-[10px] opacity-75 mt-0.5">{item.client}</div></div>
            </button>
          ))}
        </div>
        {photos.length < 4 && (<div className="mt-6 text-center bg-white rounded-2xl p-5 border border-[#D4C2AE]"><p className="text-sm text-[#6E6058] mb-3">📸 <strong className="text-[#2B2420]">Pinky:</strong> {photos.length === 0 ? 'These are sample cards. Upload your real customer photos to replace them.' : `Upload ${4 - photos.length} more photos to remove all samples.`}</p><button onClick={() => setPhotoOpen(true)} className="px-4 py-2 rounded-xl bg-[#2B2420] text-[#ECE6DD] text-sm font-medium inline-flex items-center gap-2"><Camera className="w-4 h-4" strokeWidth={2} />Open Photo Manager</button></div>)}
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 my-2"><div className="h-px bg-gradient-to-r from-transparent via-[#C9A961] to-transparent opacity-70" /></div>

      {/* EMBROIDERY STUDIO */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="relative rounded-[28px] p-6 md:p-10 overflow-hidden border border-[#D4C2AE]" style={{ background: 'linear-gradient(150deg,#FBF4EC 0%,#F8EBE2 52%,#F3E4E1 100%)' }}>
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle,#C9A96133,transparent 70%)' }} />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle,#9B4A5A22,transparent 70%)' }} />

          <div className="relative text-center mb-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#C9A961]/50 bg-[#C9A961]/15 text-[#8A6A2F] text-[11px] font-semibold tracking-wide mb-3"><Sparkles className="w-3.5 h-3.5" strokeWidth={2} />Streethva Exclusive · India&apos;s First Embroidery Studio</div>
            <h3 className="fd text-4xl md:text-6xl text-[#2B2420]">The Embroidery <em className="italic text-[#9B4A5A]">Studio</em></h3>
            <p className="text-[#6E6058] mt-2 max-w-xl mx-auto text-sm md:text-base">Pick your handwork and how much coverage you’d like. See it shimmer on a real cloth swatch — and on your outfit above — right away. &#10024;</p>
          </div>

          <div className="relative mx-auto max-w-md bg-white border border-[#D4C2AE] rounded-3xl p-5 mb-8 flex items-center gap-5 shadow-sm">
            <div className="flex-shrink-0 shadow-lg rounded-2xl"><EmbSwatch type={config.embroidery} color={threadHex(config.embColor)} size={104} radius={18} density={config.embDensity} /></div>
            <div className="text-left">
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#9B4A5A] mb-1 font-medium">Your Handwork</div>
              <div className="fd text-3xl text-[#2B2420] leading-none">{embName(config.embroidery)}</div>
              {config.embroidery !== 'none' && <div className="text-sm text-[#6E6058] mt-2">{config.embDensity === 'heavy' ? 'Full work' : config.embDensity === 'light' ? 'Light work' : 'Balanced'}</div>}
              <div className="mt-2 inline-flex items-center gap-1.5 text-[11px] text-[#1F7A52] font-semibold"><Check className="w-3.5 h-3.5" strokeWidth={2.5} />Showing on your outfit live</div>
            </div>
          </div>

          <div className="relative mb-8">
            <div className="flex items-center gap-2 mb-3"><span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#C9A961] to-[#9B7A3F] text-white text-xs font-bold flex items-center justify-center shadow">1</span><h4 className="text-[#2B2420] font-semibold text-lg">Choose Your Handwork</h4></div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {EMB.map(e => (
                <button key={e.id} onClick={() => update('embroidery', e.id)} className={`p-3 rounded-2xl text-left transition-all border-2 flex items-center gap-3 ${config.embroidery === e.id ? 'border-[#9B4A5A] bg-[#FBF1EE] shadow-md' : 'border-[#D4C2AE] bg-white hover:border-[#C58997]'}`}>
                  <div className="flex-shrink-0"><EmbSwatch type={e.id} color={threadHex(config.embColor)} size={48} radius={10} density="heavy" /></div>
                  <div className="min-w-0">
                    <div className="text-[#2B2420] font-semibold text-sm leading-tight">{e.name}</div>
                    <div className="text-[11px] text-[#6E6058] leading-snug mt-0.5">{e.desc}</div>
                    {config.embroidery === e.id && <div className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#9B4A5A] font-semibold"><Check className="w-3 h-3" strokeWidth={3} />Selected</div>}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className={`relative transition-opacity ${config.embroidery === 'none' ? 'opacity-40 pointer-events-none' : ''}`}>
            <div className="flex items-center gap-2 mb-3"><span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#C9A961] to-[#9B7A3F] text-white text-xs font-bold flex items-center justify-center shadow">2</span><h4 className="text-[#2B2420] font-semibold text-lg">How Much Handwork?</h4></div>
            <div className="grid grid-cols-3 gap-3 max-w-lg">
              {[{ id: 'light', name: 'Light', desc: 'A little, here & there' }, { id: 'medium', name: 'Medium', desc: 'Nicely balanced' }, { id: 'heavy', name: 'Heavy', desc: 'Full work · bridal' }].map(d => (
                <button key={d.id} onClick={() => update('embDensity', d.id)} className={`p-3 rounded-2xl text-center transition-all border-2 ${config.embDensity === d.id ? 'border-[#9B4A5A] bg-[#FBF1EE] shadow-md' : 'border-[#D4C2AE] bg-white hover:border-[#C58997]'}`}>
                  <div className="text-[#2B2420] font-semibold text-sm">{d.name}</div>
                  <div className="text-[10px] text-[#6E6058] mt-0.5 leading-snug">{d.desc}</div>
                </button>
              ))}
            </div>
          </div>

          <p className="relative text-center text-[11px] text-[#9C8E82] mt-7">Every piece is hand-embroidered by skilled Indian artisans. The final look is crafted to match your chosen colour and coverage.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-8 my-2"><div className="h-px bg-gradient-to-r from-transparent via-[#C9A961] to-transparent opacity-70" /></div>

      <Reviews photos={photos} />

      {/* TRUST */}
      <section className="bg-white border-y border-[#D4C2AE] py-12">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h3 className="fd text-3xl md:text-4xl text-center text-[#2B2420] mb-8">Why <em className="italic text-[#9B4A5A]">Streethva</em>?</h3>
          <div className="grid md:grid-cols-4 gap-4">
            {[{ i: '✂️', t: 'Made For You', d: 'Each outfit stitched to your exact size.', bg: '#FBEFF2', bd: '#EBC9D2' }, { i: '🇮🇳', t: 'Real Indian Handwork', d: 'Embroidery by artisans of India.', bg: '#FBF3E3', bd: '#EAD6AE' }, { i: '🚚', t: 'Home Delivery', d: 'Free delivery, pay cash on delivery.', bg: '#E9F4EE', bd: '#BFE0CC' }, { i: '⏱️', t: 'Ready in 21 Days', d: 'Hand-stitched and delivered to your door.', bg: '#EAF0F6', bd: '#C4D6E6' }].map((x, k) => (
              <div key={k} className="text-center p-5 rounded-2xl border" style={{ backgroundColor: x.bg, borderColor: x.bd }}><div className="text-4xl mb-3">{x.i}</div><h4 className="fd text-xl text-[#2B2420] mb-2">{x.t}</h4><p className="text-[#6E6058] text-sm leading-relaxed">{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#2B2018] text-[#ECE6DD]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div><h4 className="fd text-3xl italic mb-3">Streethva</h4><p className="text-sm text-[#C9A961]">by Pinky Jirawla</p><p className="text-sm text-[#C9B8AD] mt-2">Beautiful custom outfits, made with love just for you.</p></div>
            <div><h5 className="font-medium mb-3 text-sm tracking-wide">CONTACT</h5><div className="space-y-2 text-sm text-[#C9B8AD]"><a href={`tel:+${WA}`} className="flex items-center gap-2"><Phone className="w-4 h-4" />+91 70732 53654</a><a href={`https://wa.me/${WA}`} className="flex items-center gap-2"><MessageCircle className="w-4 h-4" />WhatsApp Us</a></div></div>
            <div><h5 className="font-medium mb-3 text-sm tracking-wide">SHOP</h5><div className="space-y-2 text-sm text-[#C9B8AD]"><div>Lehengas</div><div>Sarees</div><div>Kurti Sets</div></div></div>
          </div>
          <div className="border-t border-[#4A3A30] pt-6 text-center text-xs text-[#9C8B81]">© Streethva by Pinky Jirawla · Made with ♥ in India</div>
        </div>
      </footer>

      {cartOpen && <CartDrawer cart={cart} setCart={setCart} onClose={() => setCartOpen(false)} />}
      {measureOpen && <Measure onClose={() => setMeasureOpen(false)} />}
      {voiceOpen && <Voice product={product} onClose={() => setVoiceOpen(false)} onApply={(u) => { setConfig(p => ({ ...p, ...u })); setVoiceOpen(false); }} />}
      {galleryDetail && <GalleryDetail item={galleryDetail} onClose={() => setGalleryDetail(null)} />}
      {blessingCfg && <Blessing cfg={blessingCfg} onClose={() => setBlessingCfg(null)} />}
      {photoOpen && <PhotoManager photos={photos} setPhotos={setPhotos} onClose={() => setPhotoOpen(false)} />}
      {launchOpen && <LaunchHub progress={launch} setProgress={setLaunch} photos={photos} onClose={() => setLaunchOpen(false)} />}
    </div>
  );
}

// ============================================================================
// CART
// ============================================================================
function CartDrawer({ cart, setCart, onClose }) {
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm afi" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-[#ECE6DD] shadow-2xl overflow-y-auto asr">
        <div className="p-5 md:p-7">
          <div className="flex items-center justify-between mb-6"><div><div className="text-xs text-[#9B4A5A] font-medium mb-1 tracking-wide">SAVED</div><h3 className="fd text-3xl text-[#2B2420]">My Designs</h3></div><button onClick={onClose} className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"><X className="w-5 h-5" /></button></div>
          {cart.length === 0 ? (
            <div className="text-center py-16"><div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#FBF1EE] flex items-center justify-center"><ShoppingBag className="w-7 h-7 text-[#9B4A5A]" strokeWidth={1.5} /></div><p className="text-[#2B2420] font-medium">No designs saved yet</p><p className="text-sm text-[#6E6058] mt-2">Make a design and save it here</p></div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map(item => {
                  const p = PRODUCTS[item.cfg.productType];
                  return (
                    <div key={item.id} className="flex gap-3 p-3 bg-white rounded-xl border border-[#D4C2AE]">
                      <div className="w-20 h-28 flex-shrink-0 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(to bottom,#F4EFE8,#EDE6DC)' }}><OutfitArt cfg={item.cfg} uid={item.id} /></div>
                      <div className="flex-1 min-w-0">
                        <div className="fd text-lg text-[#2B2420] leading-tight">{OCCASIONS.find(o => o.id === item.cfg.occasion)?.name} {p.name}</div>
                        <div className="text-[10px] text-[#9B4A5A] mt-0.5 font-medium uppercase">{fabName(item.cfg.productType, 'bottom', item.cfg.bottomFabric)}</div>
                        <div className="flex items-center gap-1.5 mt-1.5"><div className="w-3 h-3 rounded-full border" style={{ backgroundColor: hexOf(item.cfg.topColor) }} /><div className="w-3 h-3 rounded-full border" style={{ backgroundColor: hexOf(item.cfg.bottomColor) }} /><div className="w-3 h-3 rounded-full border" style={{ backgroundColor: hexOf(item.cfg.thirdColor) }} /></div>
                        <button onClick={() => setCart(prev => prev.filter(c => c.id !== item.id))} className="text-xs text-[#9B4A5A] underline mt-2">Remove</button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <a href={enquiryURL(cart)} target="_blank" rel="noreferrer" className="w-full mt-5 py-4 rounded-xl bg-[#1EA94F] text-white font-medium text-lg shadow-lg flex items-center justify-center gap-2"><MessageCircle className="w-5 h-5" />Send All to Pinky on WhatsApp</a>
              <p className="text-xs text-[#6E6058] text-center mt-4 leading-relaxed">💝 Pinky will reply with price &amp; details · Pay cash on delivery</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// MEASURE
// ============================================================================
function Measure({ onClose }) {
  const [step, setStep] = useState(0);
  const [m, setM] = useState({});
  const [done, setDone] = useState(false);
  const cur = MEASURE[step];
  const total = MEASURE.length;
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm afi" onClick={onClose} />
      <div className="relative bg-white w-full max-w-lg rounded-t-3xl md:rounded-3xl shadow-2xl asu max-h-[92vh] overflow-y-auto">
        <div className="px-6 pt-6 pb-4 border-b border-[#EDE6DC] sticky top-0 bg-white z-10">
          <div className="flex items-center justify-between mb-4">
            <div><div className="text-[11px] tracking-[0.2em] uppercase text-[#9B4A5A] font-semibold mb-1">Made To Your Size</div><h3 className="fd text-2xl text-[#2B2420]">Your Measurements</h3></div>
            <button onClick={onClose} className="w-9 h-9 rounded-full bg-[#F4EFE8] flex items-center justify-center hover:bg-[#ECE6DD] transition"><X className="w-5 h-5 text-[#6E6058]" /></button>
          </div>
          {!done && <div className="flex items-center gap-1.5">{MEASURE.map((s, i) => <div key={s.id} className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${i < step ? 'bg-[#9B4A5A]' : i === step ? 'bg-[#C07686]' : 'bg-[#EDE6DC]'}`} />)}</div>}
        </div>
        <div className="p-6 md:p-8 min-h-[300px]">
          {!done ? (
            <div className="afi" key={step}>
              <div className="text-xs text-[#9B4A5A] font-semibold mb-2">Step {step + 1} of {total}</div>
              <h4 className="fd text-3xl md:text-4xl text-[#2B2420] mb-4">{cur.label}</h4>
              <div className="flex items-start gap-3 mb-6 p-4 bg-[#FBF1EE] rounded-xl border border-[#EBD0D6]"><Info className="w-5 h-5 text-[#9B4A5A] flex-shrink-0 mt-0.5" strokeWidth={2} /><p className="text-sm text-[#5A4F48] leading-relaxed">{cur.tip}</p></div>
              <label className="block text-xs text-[#9C8E82] font-medium uppercase tracking-wide mb-2">Enter measurement</label>
              <div className="flex items-center gap-2 bg-white rounded-xl border-2 border-[#D4C2AE] focus-within:border-[#9B4A5A] transition p-1.5 pl-5"><input type="number" step="0.5" inputMode="decimal" value={m[cur.id] || ''} onChange={e => setM(p => ({ ...p, [cur.id]: e.target.value }))} placeholder="36" className="flex-1 bg-transparent outline-none fd text-3xl text-[#2B2420] py-2 min-w-0" autoFocus /><span className="text-sm text-[#9B4A5A] bg-[#FBF1EE] px-4 py-2.5 rounded-lg font-semibold whitespace-nowrap">inches</span></div>
              <a href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-[#1EA94F] font-semibold"><MessageCircle className="w-4 h-4" />Not sure? WhatsApp Pinky for help</a>
            </div>
          ) : (
            <div className="text-center py-6 afi">
              <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#9B4A5A] to-[#C07686] flex items-center justify-center shadow-lg"><Check className="w-10 h-10 text-white" strokeWidth={2.5} /></div>
              <h4 className="fd text-3xl text-[#2B2420] mb-2">All Done! 🎉</h4>
              <p className="text-[#6E6058] max-w-md mx-auto mb-6">Your measurements are saved. We&apos;ll stitch your outfit to these exact sizes.</p>
              <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">{MEASURE.map(s => <div key={s.id} className="text-center bg-[#FBF1EE] rounded-xl p-3 border border-[#EBD0D6]"><div className="text-[10px] text-[#9C8E82] font-medium uppercase tracking-wide">{s.label}</div><div className="fd text-xl text-[#2B2420] mt-0.5">{m[s.id] || '—'}<span className="text-sm">&quot;</span></div></div>)}</div>
            </div>
          )}
        </div>
        <div className="px-6 py-4 border-t border-[#EDE6DC] flex justify-between gap-3 bg-white sticky bottom-0">
          {!done ? (<><button onClick={() => step > 0 && setStep(step - 1)} disabled={step === 0} className="px-4 py-3 text-sm font-semibold text-[#6E6058] disabled:opacity-30 flex items-center gap-1"><ChevronLeft className="w-4 h-4" />Back</button><button onClick={() => step < total - 1 ? setStep(step + 1) : setDone(true)} disabled={!m[cur.id]} className="flex-1 max-w-xs px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#9B4A5A] to-[#BE5E72] text-white font-semibold disabled:opacity-40 flex items-center justify-center gap-2">{step === total - 1 ? 'Save Measurements' : 'Next'}<ChevronRight className="w-4 h-4" /></button></>) : (<button onClick={onClose} className="w-full px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#9B4A5A] to-[#BE5E72] text-white font-semibold">Done</button>)}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VOICE
// ============================================================================
function Voice({ product, onClose, onApply }) {
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [detected, setDetected] = useState(null);
  const [supported, setSupported] = useState(true);
  const [err, setErr] = useState('');
  const ref = useRef(null);
  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setSupported(false); return; }
    const r = new SR(); r.continuous = false; r.interimResults = true; r.lang = 'en-IN';
    r.onresult = e => setTranscript(Array.from(e.results).map(x => x[0].transcript).join(''));
    r.onend = () => setListening(false);
    r.onerror = (e) => {
      setListening(false);
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') setErr('blocked');
      else if (e.error === 'no-speech') setErr('nospeech');
      else setErr('other');
    };
    ref.current = r; return () => ref.current?.stop();
  }, []);
  const process = (text) => {
    const l = text.toLowerCase(); const u = {}; const f = [];
    const cm = { red: 'crimson', lal: 'crimson', maroon: 'maroon', wine: 'wine', pink: 'rose', gulabi: 'rose', rani: 'rani', peach: 'peach', coral: 'coral', orange: 'rust', yellow: 'marigold', peela: 'marigold', mustard: 'mustard', green: 'emerald', hara: 'emerald', mint: 'mint', teal: 'teal', blue: 'royal-blue', neela: 'royal-blue', navy: 'navy', sky: 'sky', purple: 'purple', baingani: 'purple', lavender: 'lavender', gold: 'gold', golden: 'gold', sunehra: 'gold', cream: 'ivory', white: 'ivory', grey: 'grey', black: 'black', kala: 'black' };
    for (const [w, v] of Object.entries(cm)) if (l.includes(w)) { u.topColor = v; u.bottomColor = v; f.push(`Colour: ${nameOf(v)}`); break; }
    const pm = { lehenga: 'lehenga', saree: 'saree', sari: 'saree', kurti: 'kurti', kurta: 'kurti', suit: 'kurti' };
    for (const [w, v] of Object.entries(pm)) if (l.includes(w)) { u.productType = v; Object.assign(u, PRODUCT_DEFAULTS[v]); f.push(`Outfit: ${PRODUCTS[v].name}`); break; }
    const fm = { silk: 'silk', velvet: 'velvet', georgette: 'georgette', net: 'net', chiffon: 'chiffon', cotton: 'cotton', banarasi: 'banarasi', organza: 'organza', rayon: 'rayon', linen: 'linen', chanderi: 'chanderi' };
    const prod = u.productType || product.id;
    for (const [w, v] of Object.entries(fm)) if (l.includes(w)) { ['top', 'bottom', 'third'].forEach(lk => { if (PRODUCTS[prod].layers[lk].fabrics.find(x => x.id === v)) u[`${lk}Fabric`] = v; }); if (u.topFabric || u.bottomFabric || u.thirdFabric) f.push(`Cloth: ${v}`); break; }
    const om = { wedding: 'bridal', bridal: 'bridal', shaadi: 'bridal', haldi: 'haldi', mehendi: 'mehendi', party: 'sangeet', sangeet: 'sangeet', reception: 'reception', festival: 'festive', diwali: 'festive', daily: 'daily' };
    for (const [w, v] of Object.entries(om)) if (l.includes(w)) { u.occasion = v; f.push(`For: ${OCCASIONS.find(o => o.id === v)?.name}`); break; }
    if (/zardosi|zardozi|zari|bhari/.test(l)) { u.embroidery = 'zardosi'; f.push('Handwork: Zardosi'); }
    else if (/sequin|sequence|chamki|sitara/.test(l)) { u.embroidery = 'sequin'; f.push('Handwork: Sequins'); }
    else if (/aari|ari work/.test(l)) { u.embroidery = 'aari'; f.push('Handwork: Aari'); }
    else if (/thread|dhaaga|dhaga|resham/.test(l)) { u.embroidery = 'thread'; f.push('Handwork: Thread Work'); }
    else if (/bead|moti/.test(l)) { u.embroidery = 'beads'; f.push('Handwork: Beads Work'); }
    else if (/marodi|marodi/.test(l)) { u.embroidery = 'marodi'; f.push('Handwork: Marodi'); }
    else if (/mirror|shisha|sheesha/.test(l)) { u.embroidery = 'mirror'; f.push('Handwork: Mirror Work'); }
    else if (/mukesh|mukaish/.test(l)) { u.embroidery = 'mukesh'; f.push('Handwork: Mukesh'); }
    else if (/gota|gotta/.test(l)) { u.embroidery = 'gota'; f.push('Handwork: Gota'); }
    else if (/vintage|antique|purana|purani/.test(l)) { u.embroidery = 'vintage'; f.push('Handwork: Vintage'); }
    if (/golden|gold|sunehra/.test(l)) { u.embColor = 'gold'; }
    else if (/silver|chandi/.test(l)) { u.embColor = 'silver'; }
    else if (/rose gold|rosegold/.test(l)) { u.embColor = 'rosegold'; }
    else if (/copper|tamba/.test(l)) { u.embColor = 'copper'; }
    setDetected({ u, f });
  };
  const start = async () => {
    if (!supported) return;
    setTranscript(''); setDetected(null); setErr('');
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      setListening(true);
      ref.current?.start();
    } catch (e) {
      setListening(false);
      setErr('blocked');
    }
  };
  const stop = () => { setListening(false); ref.current?.stop(); if (transcript) process(transcript); };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md afi" onClick={onClose} />
      <div className="vf relative bg-gradient-to-br from-[#2B2018] via-[#3A2A26] to-[#9B4A5A] rounded-3xl p-6 md:p-8 max-w-md w-full text-center text-white asu">
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/25 flex items-center justify-center"><X className="w-4 h-4" /></button>
        <div className="text-xs text-[#FFD27A] mb-2 tracking-[0.2em] font-semibold uppercase">Easy · For Everyone</div>
        <h3 className="text-4xl mb-2 font-bold text-white">Just Speak</h3>
        <p className="text-white text-base leading-relaxed mb-5 font-medium">No need to read or type. Tap the mic and say what you want — in Hindi, Gujarati or English.</p>
        {!supported ? (<div className="bg-white/15 rounded-2xl p-4 mb-5"><p className="text-base font-medium">⚠️ Voice doesn&apos;t work in this browser. Please try Chrome or Safari.</p></div>) : (
          <>
            <div className="relative my-8">
              {listening && <><div className="absolute inset-0 rounded-full bg-[#FFD27A] apr" /><div className="absolute inset-0 rounded-full bg-[#FFD27A] apr" style={{ animationDelay: '.5s' }} /></>}
              <button onClick={listening ? stop : start} className={`relative w-28 h-28 mx-auto rounded-full flex items-center justify-center shadow-2xl ${listening ? 'bg-gradient-to-br from-[#E05858] to-[#B82E2E]' : 'bg-gradient-to-br from-[#F0C45E] to-[#B8902F]'}`}>{listening ? <MicOff className="w-12 h-12 text-white" strokeWidth={2} /> : <Mic className="w-12 h-12 text-[#1A1714]" strokeWidth={2} />}</button>
            </div>
            <p className="text-base text-white font-semibold mb-4">{listening ? '🎤 Listening… speak now' : transcript ? '✓ Tap the mic to try again' : 'Tap the mic to start'}</p>
            {err === 'blocked' && <div className="bg-white/20 border border-white/40 rounded-2xl p-4 text-left text-sm mb-4 font-medium"><p className="text-[#FFE3A8] font-bold mb-1">🔒 Microphone is off in this preview</p><p className="text-white">This test window cannot use the mic. On your real <b>live website</b>, the phone will ask <b>“Allow microphone?”</b> — tap <b>Allow</b> and it works perfectly.</p></div>}
            {err === 'nospeech' && <div className="bg-white/15 rounded-2xl p-3 text-sm mb-4 font-medium text-white">I didn&apos;t hear anything. Please tap the mic and speak again.</div>}
            {err === 'other' && <div className="bg-white/15 rounded-2xl p-3 text-sm mb-4 font-medium text-white">Mic not available here — it will work on your live website.</div>}
            {transcript && <div className="bg-white/15 rounded-2xl p-4 text-left text-base mb-4"><div className="text-xs text-[#FFD27A] mb-1 uppercase font-semibold tracking-wide">You said:</div><p className="text-white font-medium">&quot;{transcript}&quot;</p></div>}
            {detected && detected.f.length > 0 && (<div className="bg-[#FFD27A]/25 border border-[#FFD27A]/50 rounded-2xl p-4 text-left text-base mb-4"><div className="text-xs text-[#FFE3A8] mb-2 uppercase font-semibold tracking-wide">✨ We understood:</div>{detected.f.map((x, i) => <div key={i} className="mb-1 flex items-center gap-1.5 text-white font-medium"><Check className="w-4 h-4 text-[#FFD27A]" strokeWidth={2.5} />{x}</div>)}<button onClick={() => onApply(detected.u)} className="w-full mt-3 py-3 rounded-xl bg-white text-[#2B2420] font-bold text-base">Apply to My Outfit →</button></div>)}
            <div className="bg-white/10 rounded-2xl p-3 text-left text-sm"><div className="text-[#FFD27A] mb-2 font-semibold">💡 Try saying:</div><p className="text-white font-medium mb-1">&quot;Red wedding lehenga in silk&quot;</p><p className="text-white font-medium">&quot;Mujhe green saree chahiye&quot;</p></div>
          </>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// GALLERY DETAIL
// ============================================================================
// ============================================================================
// CUSTOMER REVIEWS — editorial testimonial carousel
// ============================================================================
function Stars({ n }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => <Star key={i} className={i <= n ? 'w-4 h-4 text-[#C9A961] fill-[#C9A961]' : 'w-4 h-4 text-[#D4C2AE] fill-[#D4C2AE]'} strokeWidth={1} />)}
    </div>
  );
}
function ReviewPortrait({ r, img, className = '' }) {
  if (img) return <img src={img} alt={r.name} className={className} />;
  return (
    <div className={`bg-gradient-to-br ${r.gradient} ${className}`}>
      <svg viewBox="0 0 100 130" className="w-full h-full opacity-90">
        <circle cx="50" cy="34" r="13" fill="rgba(255,255,255,0.30)" />
        <path d="M 30 64 Q 50 54 70 64 L 80 96 Q 82 122 50 122 Q 18 122 20 96 Z" fill="rgba(255,255,255,0.26)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.5" />
      </svg>
    </div>
  );
}
function Reviews({ photos = [] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const len = REVIEWS.length;
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive(a => (a + 1) % len), 6000);
    return () => clearInterval(t);
  }, [paused, len]);
  const go = (d) => setActive(a => (a + d + len) % len);
  const imgFor = (i) => photos[i]?.image || null;
  const r = REVIEWS[active];
  return (
    <section className="max-w-7xl mx-auto my-6 px-5 md:px-10 py-12 md:py-16 bg-[#FCF8EF] rounded-[28px] border border-[#E8DAC1] shadow-md" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="text-center mb-10 md:mb-14">
        <div className="inline-flex items-center gap-3 text-[11px] tracking-[0.3em] uppercase text-[#9B4A5A] mb-3"><span className="w-8 h-px bg-[#C9A961]" />Loved by Our Women<span className="w-8 h-px bg-[#C9A961]" /></div>
        <h3 className="fd text-4xl md:text-6xl text-[#2B2420] leading-tight">The Streethva <em className="italic text-[#9B4A5A]">Diaries</em></h3>
        <p className="text-[#6E6058] mt-3 max-w-xl mx-auto">Real women, real celebrations — a few words from those who wore their dream outfit.</p>
      </div>

      <div key={active} className="afade grid md:grid-cols-2 gap-8 md:gap-14 items-center">
        <div className="relative order-1">
          <div className="relative mx-auto max-w-sm md:max-w-md aspect-[4/5] rounded-[20px] overflow-hidden shadow-[0_30px_60px_-22px_rgba(43,36,32,0.5)]">
            <ReviewPortrait r={r} img={imgFor(active)} className="w-full h-full object-cover grayscale-[.35] hover:grayscale-0 transition-all duration-[900ms] ease-out scale-100 hover:scale-[1.04]" />
            <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/85 backdrop-blur flex items-center justify-center shadow"><span className="fd italic text-[#9B4A5A] text-lg">S</span></div>
          </div>
          <div className="hidden md:block absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-[20px] border border-[#C9A961]/40" />
        </div>
        <div className="order-2 text-center md:text-left">
          <Quote className="w-10 h-10 text-[#C9A961]/50 mx-auto md:mx-0 mb-4" strokeWidth={1.2} />
          <div className="flex justify-center md:justify-start"><Stars n={r.rating} /></div>
          <p className="fd text-2xl md:text-[2rem] leading-snug text-[#2B2420] italic mt-4 mb-6">&ldquo;{r.text}&rdquo;</p>
          <div className="text-sm tracking-[0.15em] uppercase text-[#2B2420] font-medium">{r.name}</div>
          <div className="text-xs text-[#9B4A5A] mt-1">{r.outfit} · {r.location}</div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-3 md:gap-4 mt-10 md:mt-14">
        <button onClick={() => go(-1)} aria-label="Previous review" className="w-10 h-10 rounded-full border border-[#D4C2AE] bg-white flex items-center justify-center text-[#6E6058] hover:border-[#9B4A5A] hover:text-[#9B4A5A] transition shrink-0"><ChevronLeft className="w-5 h-5" /></button>
        <div className="flex items-center gap-2.5">
          {REVIEWS.map((rv, i) => (
            <button key={i} onClick={() => setActive(i)} aria-label={`Review by ${rv.name}`} className={`rounded-full overflow-hidden transition-all duration-500 ${i === active ? 'w-14 h-14 ring-2 ring-[#9B4A5A] ring-offset-2 ring-offset-[#ECE6DD]' : 'w-11 h-11 opacity-55 hover:opacity-100'}`}>
              <ReviewPortrait r={rv} img={imgFor(i)} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
            </button>
          ))}
        </div>
        <button onClick={() => go(1)} aria-label="Next review" className="w-10 h-10 rounded-full border border-[#D4C2AE] bg-white flex items-center justify-center text-[#6E6058] hover:border-[#9B4A5A] hover:text-[#9B4A5A] transition shrink-0"><ChevronRight className="w-5 h-5" /></button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-12">
        <div className="text-center"><div className="fd text-3xl text-[#9B4A5A]">500+</div><div className="text-[11px] tracking-wide uppercase text-[#6E6058]">Happy Women</div></div>
        <div className="hidden sm:block w-px h-8 bg-[#D4C2AE]" />
        <div className="text-center"><div className="fd text-3xl text-[#9B4A5A]">4.9 ★</div><div className="text-[11px] tracking-wide uppercase text-[#6E6058]">Average Rating</div></div>
        <div className="hidden sm:block w-px h-8 bg-[#D4C2AE]" />
        <div className="text-center"><div className="fd text-3xl text-[#9B4A5A]">21 Days</div><div className="text-[11px] tracking-wide uppercase text-[#6E6058]">To Your Door</div></div>
      </div>

      {photos.length === 0 && <p className="text-center text-xs text-[#9C8E82] mt-8 max-w-md mx-auto">📸 Pinky: these are sample reviews. Upload real customer photos in &ldquo;My Photos&rdquo; and they&apos;ll appear here automatically — share their words with me and I&apos;ll add them.</p>}
    </section>
  );
}
// ============================================================================
// ASK YOUR LOVED ONES — the family blessing ritual
// ============================================================================
function Blessing({ cfg, onClose }) {
  const p = PRODUCTS[cfg.productType];
  const [people, setPeople] = useState([{ name: 'Mummy', yes: false }, { name: 'Sister', yes: false }, { name: 'Best Friend', yes: false }]);
  const yesCount = people.filter(x => x.yes).length;
  const allYes = people.length > 0 && yesCount === people.length;
  const toggle = (i) => setPeople(ps => ps.map((x, k) => k === i ? { ...x, yes: !x.yes } : x));
  const rename = (i, v) => setPeople(ps => ps.map((x, k) => k === i ? { ...x, name: v } : x));
  const addPerson = () => setPeople(ps => ps.length < 6 ? [...ps, { name: 'Loved One', yes: false }] : ps);
  const shareText = `Hi! 💕 I'm planning to order this custom outfit from Streethva by Pinky. Tell me honestly — do you love it?\n\n${describe(cfg)}\n\nShould I order it? 🌸`;
  const shareURL = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
  const nativeShare = async () => { try { if (typeof navigator !== 'undefined' && navigator.share) await navigator.share({ title: 'My Streethva design', text: shareText }); } catch (e) {} };
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm afi" onClick={onClose} />
      <div className="relative bg-[#ECE6DD] w-full max-w-lg rounded-t-3xl md:rounded-3xl shadow-2xl asu max-h-[94vh] overflow-y-auto">
        <div className="px-6 pt-6 pb-4 border-b border-[#D4C2AE] sticky top-0 bg-[#ECE6DD] z-10 flex items-center justify-between">
          <div><div className="text-xs text-[#9B4A5A] font-medium tracking-wide mb-1">💕 A Streethva Touch</div><h3 className="fd text-2xl md:text-3xl text-[#2B2420]">Ask Your Loved Ones</h3></div>
          <button onClick={onClose} className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6">
          <p className="text-sm text-[#6E6058] mb-5">A big day deserves a little blessing. Share your design with the people who matter — then order with full confidence. 🌸</p>
          <div className="flex gap-4 p-4 bg-white rounded-2xl border border-[#D4C2AE] mb-6">
            <div className="w-20 h-28 flex-shrink-0 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(to bottom,#F4EFE8,#EDE6DC)' }}><OutfitArt cfg={cfg} uid="bless" /></div>
            <div className="min-w-0">
              <div className="fd text-xl text-[#2B2420] leading-tight">{OCCASIONS.find(o => o.id === cfg.occasion)?.name} {p.name}</div>
              <div className="text-xs text-[#9B4A5A] mt-1 uppercase font-medium">{embName(cfg.embroidery)}{cfg.embroidery !== 'none' ? `` : ''}</div>
              <div className="flex items-center gap-1.5 mt-2"><div className="w-4 h-4 rounded-full border border-white shadow" style={{ backgroundColor: hexOf(cfg.topColor) }} /><div className="w-4 h-4 rounded-full border border-white shadow" style={{ backgroundColor: hexOf(cfg.bottomColor) }} /><div className="w-4 h-4 rounded-full border border-white shadow" style={{ backgroundColor: hexOf(cfg.thirdColor) }} /></div>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-3"><span className="w-6 h-6 rounded-full bg-[#9B4A5A] text-white text-xs font-bold flex items-center justify-center">1</span><h4 className="font-semibold text-[#2B2420]">Send it to them</h4></div>
          <a href={shareURL} target="_blank" rel="noreferrer" className="w-full py-3.5 rounded-xl bg-[#1EA94F] text-white font-semibold flex items-center justify-center gap-2 mb-2"><MessageCircle className="w-5 h-5" strokeWidth={2} />Send on WhatsApp</a>
          {typeof navigator !== 'undefined' && navigator.share && <button onClick={nativeShare} className="w-full py-3 rounded-xl border-2 border-[#D4C2AE] text-[#6E6058] font-medium mb-2">More ways to share</button>}
          <p className="text-xs text-[#9C8E82] mb-6">Pick your mummy, sister or friends — they can reply right there. 💬</p>
          <div className="flex items-center gap-2 mb-3"><span className="w-6 h-6 rounded-full bg-[#9B4A5A] text-white text-xs font-bold flex items-center justify-center">2</span><h4 className="font-semibold text-[#2B2420]">Who loved it?</h4></div>
          <div className="space-y-2">
            {people.map((person, i) => (
              <div key={i} className={`flex items-center gap-3 p-2.5 rounded-xl border-2 transition ${person.yes ? 'border-[#9B4A5A] bg-[#FBF1EE]' : 'border-[#D4C2AE] bg-white'}`}>
                <input value={person.name} onChange={e => rename(i, e.target.value)} className="flex-1 bg-transparent outline-none text-[#2B2420] font-medium min-w-0" />
                <button onClick={() => toggle(i)} className={`px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 transition flex-shrink-0 ${person.yes ? 'bg-[#9B4A5A] text-white' : 'bg-[#F3ECE4] text-[#9B4A5A]'}`}>{person.yes ? 'Loved it 💕' : 'Tap when yes'}</button>
              </div>
            ))}
          </div>
          {people.length < 6 && <button onClick={addPerson} className="mt-2 text-sm text-[#9B4A5A] font-medium flex items-center gap-1"><Plus className="w-4 h-4" strokeWidth={2} />Add someone</button>}
          <div className="mt-5">
            {allYes ? (
              <div className="text-center bg-gradient-to-br from-[#1F6F4A] to-[#2E9E68] rounded-2xl p-5 text-white afi">
                <div className="text-4xl mb-1">💕</div><div className="fd text-2xl">Everyone loves it!</div>
                <p className="text-sm opacity-90 mb-4">You have your blessing, Mam. Time to make it yours.</p>
                <a href={enquiryURL([cfg])} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#1F6F4A] font-semibold"><MessageCircle className="w-5 h-5" />Order with Pinky</a>
              </div>
            ) : (
              <div className="text-center text-sm text-[#6E6058] bg-white rounded-xl p-3 border border-[#D4C2AE]"><span className="font-semibold text-[#9B4A5A]">{yesCount} of {people.length}</span> said yes so far {yesCount > 0 ? '💕' : '— share it above to begin'}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
function GalleryDetail({ item, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md afi" onClick={onClose} />
      <div className="relative bg-[#ECE6DD] rounded-3xl max-w-md w-full overflow-hidden asu shadow-2xl">
        <button onClick={onClose} className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center shadow z-10"><X className="w-5 h-5" /></button>
        <div className={`aspect-[3/4] relative ${!item.image && `bg-gradient-to-br ${item.gradient}`}`}>{item.image ? <img src={item.image} alt={item.label} className="absolute inset-0 w-full h-full object-cover" /> : <svg viewBox="0 0 100 130" className="absolute inset-0 w-full h-full p-8 opacity-90"><path d="M 40 20 Q 50 30 60 20 L 65 30 L 70 50 L 85 120 L 15 120 L 30 50 L 35 30 Z" fill="rgba(255,255,255,0.3)" stroke="rgba(255,255,255,0.5)" strokeWidth="0.5" /></svg>}</div>
        <div className="p-5"><div className="text-[10px] tracking-wide uppercase text-[#9C8E82]">{item.occasion} · {item.type}</div><h3 className="fd text-3xl text-[#2B2420] mt-1">{item.label}</h3><p className="text-sm text-[#6E6058] mt-1">Made for {item.client}</p><div className="mt-4 flex gap-2"><button className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#9B4A5A] to-[#C07686] text-white font-medium">Make Like This</button><a href={`https://wa.me/${WA}`} className="px-4 py-3 rounded-xl bg-[#1EA94F] text-white flex items-center justify-center"><MessageCircle className="w-5 h-5" /></a></div></div>
      </div>
    </div>
  );
}

// ============================================================================
// PHOTO MANAGER
// ============================================================================
function PhotoManager({ photos, setPhotos, onClose }) {
  const fileRef = useRef(null);
  const [editing, setEditing] = useState(null);
  const [view, setView] = useState(photos.length === 0 ? 'tips' : 'gallery');
  const onFiles = (e) => {
    Array.from(e.target.files).forEach(file => {
      if (!file.type.startsWith('image/')) return alert('Please upload image files only (JPG, PNG)');
      if (file.size > 5 * 1024 * 1024) return alert('Photo too large. Please use photos under 5 MB.');
      const reader = new FileReader();
      reader.onload = ev => setPhotos(prev => [{ id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, image: ev.target.result, label: 'My Creation', client: 'Add customer name', occasion: 'Wedding', type: 'lehenga' }, ...prev]);
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };
  const del = (id) => { if (confirm('Remove this photo?')) setPhotos(p => p.filter(x => x.id !== id)); };
  const tips = [
    { n: 1, i: '☀️', t: 'Use Daylight', d: 'Shoot near a window or outdoors in morning/evening light. Avoid yellow tube lights and harsh direct sun.' },
    { n: 2, i: '🎨', t: 'Plain Background', d: 'Use a plain wall (white, cream, beige). A clean bedsheet on a wall also works.' },
    { n: 3, i: '👗', t: 'Show Full Outfit', d: 'Capture head to toe. Customer stands straight, hands at sides or holding the dupatta.' },
    { n: 4, i: '📱', t: 'Hold Phone Tall', d: 'Use Portrait Mode if available — it blurs background and makes the outfit pop.' },
    { n: 5, i: '🔄', t: 'Take 5–10 Shots', d: 'Front, side, close-up of embroidery, twirl. Pick the best — never just the first.' },
    { n: 6, i: '🙏', t: 'Ask Permission', d: 'Always ask the customer before using her photo. Most happy customers say yes!' },
    { n: 7, i: '✨', t: 'Edit Gently', d: 'Use free Snapseed app: brightness +15%, slight saturation. Do NOT over-filter.' },
    { n: 8, i: '💯', t: 'Keep It Real', d: 'Real photos beat stock photos. Customers trust authentic pictures.' },
  ];
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm afi" onClick={onClose} />
      <div className="relative bg-[#ECE6DD] w-full max-w-4xl rounded-t-3xl md:rounded-3xl shadow-2xl asu max-h-[95vh] overflow-y-auto">
        <input ref={fileRef} type="file" accept="image/*" multiple onChange={onFiles} className="hidden" />
        <div className="px-6 pt-6 pb-4 border-b border-[#D4C2AE] sticky top-0 bg-[#ECE6DD] z-10">
          <div className="flex items-center justify-between mb-4"><div><div className="text-xs text-[#9B4A5A] font-medium mb-1 tracking-wide flex items-center gap-1.5"><Camera className="w-3.5 h-3.5" />PHOTO MANAGER</div><h3 className="fd text-2xl md:text-3xl text-[#2B2420]">Your Customer Photos</h3><p className="text-xs text-[#6E6058] mt-1">{photos.length} uploaded</p></div><button onClick={onClose} className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"><X className="w-5 h-5" /></button></div>
          <div className="flex gap-2"><button onClick={() => setView('gallery')} className={`px-4 py-2 rounded-full text-sm font-medium ${view === 'gallery' ? 'bg-[#2B2420] text-[#ECE6DD]' : 'bg-white text-[#6E6058] border border-[#D4C2AE]'}`}>My Photos ({photos.length})</button><button onClick={() => setView('tips')} className={`px-4 py-2 rounded-full text-sm font-medium ${view === 'tips' ? 'bg-[#2B2420] text-[#ECE6DD]' : 'bg-white text-[#6E6058] border border-[#D4C2AE]'}`}>📸 Photo Tips</button></div>
        </div>
        <div className="p-6 md:p-8">
          {view === 'tips' ? (
            <div className="afi">
              <div className="bg-gradient-to-br from-[#9B4A5A] to-[#C07686] rounded-2xl p-5 text-white mb-6"><h4 className="fd text-xl md:text-2xl mb-2">📷 How to Take Beautiful Photos</h4><p className="text-sm text-white/90">Follow these simple tips — your photos will look professional even with just a smartphone!</p></div>
              <div className="space-y-3">{tips.map(t => (<div key={t.n} className="bg-white rounded-2xl p-4 border border-[#D4C2AE] flex gap-4"><div className="w-12 h-12 rounded-xl bg-[#FBF1EE] flex items-center justify-center text-2xl flex-shrink-0">{t.i}</div><div><div className="flex items-center gap-2 mb-1"><span className="w-5 h-5 rounded-full bg-[#9B4A5A] text-white text-xs font-medium flex items-center justify-center">{t.n}</span><h5 className="fd text-lg text-[#2B2420]">{t.t}</h5></div><p className="text-sm text-[#6E6058] leading-relaxed">{t.d}</p></div></div>))}</div>
              <button onClick={() => { setView('gallery'); setTimeout(() => fileRef.current?.click(), 100); }} className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-[#9B4A5A] to-[#C07686] text-white font-medium text-lg shadow-lg flex items-center justify-center gap-2"><Upload className="w-5 h-5" />Ready! Upload Photos Now</button>
            </div>
          ) : (
            <div className="afi">
              {photos.length === 0 ? (
                <div className="text-center py-12"><div className="w-24 h-24 mx-auto mb-4 rounded-full bg-[#FBF1EE] flex items-center justify-center"><ImageIcon className="w-12 h-12 text-[#9B4A5A]" strokeWidth={1.5} /></div><h4 className="fd text-2xl text-[#2B2420] mb-2">No photos yet</h4><p className="text-[#6E6058] text-sm mb-6 max-w-md mx-auto">Upload your customer photos to replace the sample cards on your website.</p><button onClick={() => fileRef.current?.click()} className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#9B4A5A] to-[#C07686] text-white font-medium inline-flex items-center gap-2 shadow-lg"><Upload className="w-5 h-5" />Upload First Photo</button></div>
              ) : (
                <>
                  <button onClick={() => fileRef.current?.click()} className="w-full mb-5 py-4 rounded-2xl bg-gradient-to-r from-[#9B4A5A] to-[#C07686] text-white font-medium shadow-lg flex items-center justify-center gap-2"><Plus className="w-5 h-5" />Add More Photos</button>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">{photos.map(p => (
                    <div key={p.id} className="relative bg-white rounded-2xl overflow-hidden border border-[#D4C2AE] shadow-sm">
                      <div className="aspect-[3/4] relative"><img src={p.image} alt={p.label} className="absolute inset-0 w-full h-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" /><button onClick={() => del(p.id)} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500/90 text-white flex items-center justify-center shadow"><X className="w-4 h-4" strokeWidth={2.5} /></button><div className="absolute bottom-0 left-0 right-0 p-2.5 text-white"><div className="text-[10px] opacity-75 uppercase">{p.occasion} · {p.type}</div><div className="fd text-base leading-tight">{p.label}</div><div className="text-[10px] opacity-75">{p.client}</div></div></div>
                      <button onClick={() => setEditing(p)} className="w-full py-2.5 bg-[#FBF1EE] text-[#9B4A5A] text-xs font-medium border-t border-[#D4C2AE]">✏️ Edit Details</button>
                    </div>
                  ))}</div>
                  <div className="mt-5 bg-[#FBF1EE] rounded-xl p-4 text-sm text-[#6E6058] border border-[#D4C2AE]"><p className="flex items-start gap-2"><Info className="w-4 h-4 text-[#9B4A5A] flex-shrink-0 mt-0.5" strokeWidth={2} /><span>Photos are saved on this device for now. When your website goes live, your helper will upload them permanently.</span></p></div>
                </>
              )}
            </div>
          )}
        </div>
        {editing && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60" onClick={() => setEditing(null)} />
            <div className="relative bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl">
              <h4 className="fd text-xl text-[#2B2420] mb-4">Edit Photo Details</h4>
              <div className="space-y-3">
                <div><label className="text-xs text-[#9C8E82] font-medium uppercase tracking-wide block mb-1">Design Name</label><input value={editing.label} onChange={e => setEditing({ ...editing, label: e.target.value })} className="w-full px-3 py-2.5 rounded-lg border border-[#D4C2AE] outline-none focus:border-[#9B4A5A]" /></div>
                <div><label className="text-xs text-[#9C8E82] font-medium uppercase tracking-wide block mb-1">Customer Name &amp; City</label><input value={editing.client} onChange={e => setEditing({ ...editing, client: e.target.value })} className="w-full px-3 py-2.5 rounded-lg border border-[#D4C2AE] outline-none focus:border-[#9B4A5A]" /></div>
                <div><label className="text-xs text-[#9C8E82] font-medium uppercase tracking-wide block mb-1">Outfit Type</label><select value={editing.type} onChange={e => setEditing({ ...editing, type: e.target.value })} className="w-full px-3 py-2.5 rounded-lg border border-[#D4C2AE] outline-none bg-white">{Object.values(PRODUCTS).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></div>
                <div><label className="text-xs text-[#9C8E82] font-medium uppercase tracking-wide block mb-1">Occasion</label><select value={editing.occasion} onChange={e => setEditing({ ...editing, occasion: e.target.value })} className="w-full px-3 py-2.5 rounded-lg border border-[#D4C2AE] outline-none bg-white">{OCCASIONS.map(o => <option key={o.id} value={o.name}>{o.name}</option>)}</select></div>
              </div>
              <div className="flex gap-2 mt-5"><button onClick={() => setEditing(null)} className="flex-1 py-2.5 rounded-xl border border-[#D4C2AE] text-[#6E6058] font-medium">Cancel</button><button onClick={() => { setPhotos(prev => prev.map(x => x.id === editing.id ? editing : x)); setEditing(null); }} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#9B4A5A] to-[#C07686] text-white font-medium">Save</button></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// LAUNCH HUB
// ============================================================================
function LaunchHub({ progress, setProgress, photos, onClose }) {
  const [active, setActive] = useState(null);
  const toggle = (id) => setProgress(p => ({ ...p, [id]: !p[id] }));
  const completed = Object.values(progress).filter(Boolean).length;
  const pct = (completed / LAUNCH_STEPS.length) * 100;
  const guides = {
    domain: { cost: '₹900–1200', time: '15 min', steps: ['Go to godaddy.in OR bigrock.in', 'Search "streethva.com" and click Search', 'If free, click Add to Cart', 'If taken, try streethva.in or streethvabypinky.com', 'Skip all extras (Privacy, Hosting, Email)', 'Pay by UPI/Card for 1 year', 'Save your login email & password safely!'] },
    whatsapp: { cost: 'FREE', time: '20 min', steps: ['Download "WhatsApp Business" app (free)', 'Sign up with your phone number', 'Add business name: Streethva by Pinky Jirawla', 'Category: Clothing / Fashion', 'Add your logo as profile photo', 'Set Quick Replies and business hours'] },
    photos: { cost: 'FREE', time: '1–2 hrs', autoCheck: photos.length >= 6, steps: ['Tap "My Photos" in the top bar', 'Read the Photo Tips tab first', 'Take 6–10 good photos of past work', 'Upload them with the Upload button', 'Add a name & customer for each photo'] },
    prices: { cost: 'FREE', time: '30 min', steps: ['Decide price for each outfit type', 'Decide extra cost for premium cloth (silk, velvet)', 'Decide cost for heavy embroidery', 'Write these down — you will tell customers on WhatsApp', 'No prices show on the website, so you stay flexible'] },
    github: { cost: 'FREE', time: '5 min', steps: ['Go to github.com', 'Click Sign Up', 'Use your email, make a strong password', 'Pick a simple username like "streethva"', 'Verify your email'] },
    vercel: { cost: 'FREE', time: '5 min', steps: ['Go to vercel.com', 'Click Sign Up', 'Choose "Continue with GitHub"', 'Allow access', 'Pick the free Hobby plan'] },
    developer: { cost: '₹500–2000', time: '1–2 hrs', steps: ['Go to fiverr.com OR internshala.com', 'Search "Next.js Vercel deployment"', 'Pick someone with good ratings', 'Send them the website code + your logins', 'They will give you a link in 1–2 hours'] },
    deploy: { cost: 'Included', time: '30 min', steps: ['Helper creates a GitHub project', 'Pastes the website code', 'Connects Vercel to it', 'You get a link like streethva.vercel.app', 'Open it on your phone to test'] },
    dns: { cost: 'FREE', time: '30 min – 1 day', steps: ['In Vercel: Project → Settings → Domains', 'Add streethva.com', 'Vercel shows 2 records (like A 76.76.21.21)', 'Login to GoDaddy → DNS settings', 'Add the 2 records', 'Wait 30 min to 24 hrs', 'Visit streethva.com — your website appears! 🎉'] },
    live: { cost: 'FREE', time: 'Ongoing', steps: ['Add streethva.com to your Instagram bio', 'Post: "My website is live!"', 'Share on WhatsApp Status', 'Make a free Google My Business listing', 'Post 1 photo daily for 30 days', 'Reply to every message within 1 hour', 'Celebrate! 🎉'] },
  };
  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm afi" onClick={onClose} />
      <div className="relative bg-[#ECE6DD] w-full max-w-3xl rounded-t-3xl md:rounded-3xl shadow-2xl asu max-h-[95vh] overflow-y-auto">
        <div className="px-6 pt-6 pb-5 border-b border-[#D4C2AE] sticky top-0 bg-[#ECE6DD] z-10">
          <div className="flex items-center justify-between mb-4"><div><div className="text-xs text-[#9B4A5A] font-medium mb-1 tracking-wide flex items-center gap-1.5"><Rocket className="w-3.5 h-3.5" />LAUNCH HUB</div><h3 className="fd text-2xl md:text-3xl text-[#2B2420]">Take Streethva Live</h3><p className="text-xs text-[#6E6058] mt-1">{completed} of {LAUNCH_STEPS.length} done · {pct === 100 ? '🎉 YOU DID IT!' : 'You can do this!'}</p></div><button onClick={onClose} className="w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm"><X className="w-5 h-5" /></button></div>
          <div className="h-3 bg-[#D4C2AE] rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-[#9B4A5A] via-[#C07686] to-[#B8915A] transition-all duration-500" style={{ width: `${pct}%` }} /></div>
        </div>
        <div className="p-6 md:p-8">
          <div className="bg-[#2B2018] rounded-2xl p-5 text-[#ECE6DD] mb-6"><h4 className="fd text-xl md:text-2xl mb-2">📋 Your Launch Plan</h4><p className="text-sm text-[#C9A961] leading-relaxed">Follow these 10 steps in order. Tap any step to see what to do. Check it when done. Full setup costs about ₹1,500–3,500.</p></div>
          <div className="space-y-2">
            {LAUNCH_STEPS.map((step, i) => {
              const g = guides[step.id]; const open = active === step.id; const isDone = progress[step.id] || g?.autoCheck;
              return (
                <div key={step.id} className={`rounded-2xl border-2 transition-all overflow-hidden ${isDone ? 'border-[#1F5F4A] bg-[#F0F7F3]' : open ? 'border-[#9B4A5A] bg-white shadow-md' : 'border-[#D4C2AE] bg-white'}`}>
                  <button onClick={() => setActive(open ? null : step.id)} className="w-full p-4 text-left flex items-center gap-3">
                    <button onClick={(e) => { e.stopPropagation(); toggle(step.id); }} className="flex-shrink-0">{isDone ? <CheckCircle2 className="w-7 h-7 text-[#1F5F4A]" strokeWidth={2} /> : <Circle className="w-7 h-7 text-[#B8915A]" strokeWidth={1.5} />}</button>
                    <div className="flex-1 min-w-0"><div className="flex items-center gap-2 flex-wrap"><span className="text-xs font-medium text-[#9C8E82]">STEP {i + 1}</span>{g?.cost && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FBF1EE] text-[#9B4A5A]">{g.cost}</span>}{g?.time && <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FBF1EE] text-[#9B4A5A]">{g.time}</span>}</div><div className="fd text-lg text-[#2B2420] leading-tight mt-0.5">{step.title}</div></div>
                    <ChevronRight className={`w-5 h-5 text-[#9C8E82] flex-shrink-0 transition-transform ${open ? 'rotate-90' : ''}`} strokeWidth={1.8} />
                  </button>
                  {open && g && (
                    <div className="px-5 pb-5 pt-2 border-t border-[#D4C2AE]/60 afi">
                      <ol className="space-y-2">{g.steps.map((s, idx) => (<li key={idx} className="flex gap-3 text-sm text-[#2B2420]"><span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#FBF1EE] text-[#9B4A5A] text-xs font-medium flex items-center justify-center">{idx + 1}</span><span className="leading-relaxed pt-0.5">{s}</span></li>))}</ol>
                      {!isDone && <button onClick={() => toggle(step.id)} className="mt-4 w-full py-2.5 rounded-xl bg-gradient-to-r from-[#1F5F4A] to-[#52B788] text-white text-sm font-medium flex items-center justify-center gap-2"><Check className="w-4 h-4" strokeWidth={2.5} />Mark as Done</button>}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <a href="https://fiverr.com" target="_blank" rel="noreferrer" className="p-4 bg-white rounded-2xl border border-[#D4C2AE] text-center hover:shadow-md transition"><div className="text-2xl mb-1">💼</div><div className="fd text-lg text-[#2B2420]">Fiverr</div><div className="text-xs text-[#9B4A5A] mt-1 flex items-center justify-center gap-1">Find a helper <ExternalLink className="w-3 h-3" /></div></a>
            <a href="https://internshala.com" target="_blank" rel="noreferrer" className="p-4 bg-white rounded-2xl border border-[#D4C2AE] text-center hover:shadow-md transition"><div className="text-2xl mb-1">🇮🇳</div><div className="fd text-lg text-[#2B2420]">Internshala</div><div className="text-xs text-[#9B4A5A] mt-1 flex items-center justify-center gap-1">Indian students <ExternalLink className="w-3 h-3" /></div></a>
          </div>
          {pct === 100 && (<div className="mt-6 bg-gradient-to-br from-[#1F5F4A] to-[#52B788] rounded-2xl p-6 text-center text-white"><div className="text-5xl mb-2">🎉</div><h4 className="fd text-2xl mb-2">Congratulations, Pinky!</h4><p className="text-sm opacity-90">Streethva is live. Now go get those customers!</p></div>)}
        </div>
      </div>
    </div>
  );
}
