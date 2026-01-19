'use client';

import { cn } from "@/lib/utils";

// Define the interface for the votes object to remove 'any' errors
interface VoteData {
  longevity?: Record<string, number>;
  sillage?: Record<string, number>;
  gender?: Record<string, number>;
  value?: Record<string, number>;
}

const SCALES = {
  longevity: ['very_weak', 'weak', 'moderate', 'long_lasting', 'eternal'],
  sillage: ['intimate', 'moderate', 'strong', 'enormous'],
  gender: ['female', 'more_female', 'unisex', 'more_male', 'male'],
  value: ['way_overpriced', 'overpriced', 'ok', 'good_value', 'great_value']
} as const;

const LABELS: Record<string, string> = {
  very_weak: 'Very Weak', weak: 'Weak', moderate: 'Moderate', long_lasting: 'Long Lasting', eternal: 'Eternal',
  intimate: 'Intimate', strong: 'Strong', enormous: 'Enormous',
  female: 'Female', more_female: 'More Female', unisex: 'Unisex', more_male: 'More Male', male: 'Male',
  way_overpriced: 'Way Overpriced', overpriced: 'Overpriced', ok: 'Ok', good_value: 'Good Value', great_value: 'Great Value'
};

function VoteRow({ label, count, max }: { label: string, count: number, max: number }) {
  const percent = max > 0 ? (count / max) * 100 : 0;
  return (
    <div className="flex items-center gap-3 text-xs mb-1 group">
      <span className="w-24 text-gray-500 text-right group-hover:text-black transition-colors">{label}</span>
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-orange-300 to-orange-500 rounded-full" 
          style={{ width: `${percent}%` }} 
        />
      </div>
      <span className="w-6 text-gray-400 font-mono">{count}</span>
    </div>
  );
}

export default function VotingSystem({ votes }: { votes: VoteData | null }) {
  if (!votes) return null;

  const renderSection = (title: string, key: keyof typeof SCALES) => {
    const data = votes[key] || {};
    const values = Object.values(data).map(v => Number(v));
    const maxVal = values.length > 0 ? Math.max(...values) : 1;
    
    return (
      <div className="mb-6 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
        <h4 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3 border-b pb-2">{title}</h4>
        {SCALES[key].map((scaleKey) => (
          <VoteRow 
            key={scaleKey} 
            label={LABELS[scaleKey] || scaleKey} 
            count={Number(data[scaleKey]) || 0} 
            max={maxVal} 
          />
        ))}
      </div>
    );
  };

  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-4")}>
      {renderSection('Longevity', 'longevity')}
      {renderSection('Sillage', 'sillage')}
      {renderSection('Gender', 'gender')}
      {renderSection('Price Value', 'value')}
    </div>
  );
}