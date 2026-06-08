'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { trackEvent } from '../lib/analytics';

type FlowStep = 'hero' | 'paste' | 'choose-type' | 'results';
type ProductType = 'jewelry' | 'home-decor' | 'clothing' | 'art' | 'other';

export default function LandingClient() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<FlowStep>('hero');
  const [listingInput, setListingInput] = useState('');
  const [, setSelectedType] = useState<ProductType | null>(null);
  
  const utmParams = {
    platform: searchParams.get('platform') || '',
    published_asset_id: searchParams.get('published_asset_id') || '',
    base_video_id: searchParams.get('base_video_id') || '',
    cta_module_id: searchParams.get('cta_module_id') || '',
    product_type: searchParams.get('product_type') || '',
    hook_type: searchParams.get('hook_type') || '',
  };

  useEffect(() => {
    trackEvent('page_view', { page_path: '/', ...utmParams });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCtaClick = (placement: string) => {
    trackEvent('cta_click', { placement, action: 'start_check', ...utmParams });
    setStep('paste');
  };

  const handlePasteSubmit = () => {
    if (!listingInput.trim()) return;
    trackEvent('form_step', { step: 'paste_complete', ...utmParams });
    setStep('choose-type');
  };

  const handleTypeSelect = (type: ProductType) => {
    setSelectedType(type);
    trackEvent('form_step', { step: 'type_selected', type, ...utmParams });
    setStep('results');
  };

  if (step === 'paste') {
    return (
      <div className="min-h-screen bg-white px-4 py-8">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => setStep('hero')}
            className="text-gray-600 mb-4 text-sm"
          >
            ← Back
          </button>
          <h2 className="text-xl font-semibold mb-4">Paste your Etsy listing</h2>
          <textarea
            value={listingInput}
            onChange={(e) => setListingInput(e.target.value)}
            placeholder="Paste your listing title, description, or URL here..."
            className="w-full h-40 border border-gray-300 rounded-lg p-3 text-sm"
          />
          <button
            onClick={handlePasteSubmit}
            disabled={!listingInput.trim()}
            className="w-full mt-4 bg-black text-white py-3 rounded-full font-medium disabled:opacity-50"
          >
            Continue
          </button>
        </div>
      </div>
    );
  }

  if (step === 'choose-type') {
    const types: { id: ProductType; label: string }[] = [
      { id: 'jewelry', label: 'Jewelry' },
      { id: 'home-decor', label: 'Home Decor' },
      { id: 'clothing', label: 'Clothing' },
      { id: 'art', label: 'Art' },
      { id: 'other', label: 'Other' },
    ];

    return (
      <div className="min-h-screen bg-white px-4 py-8">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => setStep('paste')}
            className="text-gray-600 mb-4 text-sm"
          >
            ← Back
          </button>
          <h2 className="text-xl font-semibold mb-4">What type of product is it?</h2>
          <div className="grid grid-cols-2 gap-3">
            {types.map((type) => (
              <button
                key={type.id}
                onClick={() => handleTypeSelect(type.id)}
                className="border border-gray-300 rounded-lg py-4 font-medium hover:border-black transition"
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (step === 'results') {
    const mockChecklist = [
      { field: 'Title', status: 'needs_work', suggestion: 'Use buyer-focused keywords instead of creative phrases' },
      { field: 'Tags', status: 'good', suggestion: 'Most tags are relevant, consider adding 2-3 long-tail variations' },
      { field: 'Photo Order', status: 'needs_work', suggestion: 'Move your lifestyle shot to position 1 for better engagement' },
      { field: 'Description', status: 'good', suggestion: 'Clear and scannable, add a size/material FAQ at the end' },
    ];

    const mockRewrite = {
      title: 'Handmade Silver Moon Phase Necklace - Dainty Layering Jewelry for Women',
      tags: 'moon necklace, silver necklace, dainty jewelry, layering necklace, moon phase, celestial jewelry',
      description: 'A delicate silver necklace featuring moon phases. Perfect for layering or wearing alone. Handmade with sterling silver. Chain length: 16" + 2" extender.',
    };

    return (
      <div className="min-h-screen bg-white px-4 py-8">
        <div className="max-w-lg mx-auto">
          <button
            onClick={() => setStep('hero')}
            className="text-gray-600 mb-4 text-sm"
          >
            ← Start Over
          </button>
          <h2 className="text-xl font-semibold mb-6">Your Listing Check Results</h2>
          
          <div className="space-y-4 mb-8">
            <h3 className="font-semibold text-sm text-gray-600">CHECKLIST</h3>
            {mockChecklist.map((item) => (
              <div key={item.field} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{item.field}</span>
                  <span className={`text-xs px-2 py-1 rounded ${
                    item.status === 'good' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.status === 'good' ? 'Good' : 'Needs Work'}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{item.suggestion}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 mb-8">
            <h3 className="font-semibold text-sm text-gray-600">REWRITE PREVIEW</h3>
            <div className="border border-gray-200 rounded-lg p-4 space-y-3">
              <div>
                <div className="text-xs text-gray-500 mb-1">Title</div>
                <div className="text-sm">{mockRewrite.title}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Tags</div>
                <div className="text-sm">{mockRewrite.tags}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500 mb-1">Description</div>
                <div className="text-sm">{mockRewrite.description}</div>
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              trackEvent('cta_click', { placement: 'results_bottom', action: 'run_another', ...utmParams });
              setStep('hero');
              setListingInput('');
              setSelectedType(null);
            }}
            className="w-full bg-black text-white py-3 rounded-full font-medium"
          >
            Run Another Check
          </button>
        </div>
      </div>
    );
  }

  // Hero step
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="px-4 pt-12 pb-8">
        <div className="max-w-lg mx-auto">
          <h1 className="text-3xl font-bold leading-tight mb-4">
            Turn one Etsy listing into a clearer title, tags, and buyer-friendly description.
          </h1>
          
          {/* Before/After Proof Card - Structural placeholder */}
          <div className="my-6 border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="text-xs text-gray-500 mb-3 text-center">BEFORE → AFTER</div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <div className="font-semibold mb-2">Before</div>
                <div className="space-y-1">
                  <div className="text-gray-600"><span className="font-medium">Title:</span> Creative phrase</div>
                  <div className="text-gray-600"><span className="font-medium">Tags:</span> Generic terms</div>
                  <div className="text-gray-600"><span className="font-medium">Photo Order:</span> Product last</div>
                  <div className="text-gray-600"><span className="font-medium">Description:</span> Dense paragraph</div>
                </div>
              </div>
              <div>
                <div className="font-semibold mb-2">After</div>
                <div className="space-y-1">
                  <div className="text-gray-600"><span className="font-medium">Title:</span> Buyer keywords</div>
                  <div className="text-gray-600"><span className="font-medium">Tags:</span> Specific + long-tail</div>
                  <div className="text-gray-600"><span className="font-medium">Photo Order:</span> Lifestyle first</div>
                  <div className="text-gray-600"><span className="font-medium">Description:</span> Scannable bullets</div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <button
            onClick={() => handleCtaClick('hero')}
            className="w-full bg-black text-white py-4 rounded-full font-medium text-lg mb-3"
          >
            Run a listing check
          </button>

          {/* Trust Disclaimer */}
          <p className="text-xs text-gray-500 text-center px-2">
            Not affiliated with Etsy. Suggestions only — no sales guarantee. Review before publishing.
          </p>
        </div>
      </div>

      {/* How It Works */}
      <div className="px-4 py-8 bg-gray-50">
        <div className="max-w-lg mx-auto">
          <h2 className="text-lg font-semibold mb-4 text-center">How it works</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-semibold">1</div>
              <p className="text-sm text-gray-700">Paste listing</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-semibold">2</div>
              <p className="text-sm text-gray-700">Choose type</p>
            </div>
            <div>
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mx-auto mb-2 text-lg font-semibold">3</div>
              <p className="text-sm text-gray-700">Get checklist</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
