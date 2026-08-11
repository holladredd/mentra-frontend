'use client';

import { useState } from 'react';
import {
  FiSave, FiEye, FiEyeOff, FiPlusCircle, FiTrash2,
  FiStar, FiDollarSign, FiMapPin, FiTag, FiBook,
  FiToggleLeft, FiToggleRight, FiCheckCircle, FiAlertCircle
} from 'react-icons/fi';
import Swal from 'sweetalert2';

const BILLING_TYPES = ['hourly', 'flat_rate'];
const LEVEL_OPTIONS = ['Beginner', 'Intermediate', 'Advanced', 'All Levels'];
const GRADIENT_OPTIONS = [
  { label: 'Blue → Indigo', value: 'from-blue-500 to-indigo-600' },
  { label: 'Green → Emerald', value: 'from-green-500 to-emerald-600' },
  { label: 'Purple → Pink', value: 'from-purple-500 to-pink-600' },
  { label: 'Orange → Red', value: 'from-orange-500 to-red-600' },
  { label: 'Teal → Cyan', value: 'from-teal-500 to-cyan-600' },
];

const DEFAULT_LISTING = {
  name: 'Your Name',
  title: 'Your Professional Title',
  about: '',
  location: 'Remote',
  tags: [],
  billingType: 'hourly',
  rate: 15000,
  color: 'from-blue-500 to-indigo-600',
  availability: 'Available Today',
  packageDetails: { durationMonths: 1, daysPerWeek: 3 },
  curriculum: [],
  isPublished: false,
};

export default function CoachListingPage() {
  const [listing, setListing] = useState(DEFAULT_LISTING);
  const [preview, setPreview] = useState(false);
  const [newTag, setNewTag] = useState('');
  const [newCurriculumItem, setNewCurriculumItem] = useState({ title: '', duration: '', level: 'Beginner' });

  // ── Field helpers ──
  const update = (field, value) => setListing(prev => ({ ...prev, [field]: value }));
  const updatePackage = (field, value) =>
    setListing(prev => ({ ...prev, packageDetails: { ...prev.packageDetails, [field]: value } }));

  // Tags
  const addTag = () => {
    const t = newTag.trim();
    if (t && !listing.tags.includes(t)) {
      update('tags', [...listing.tags, t]);
      setNewTag('');
    }
  };
  const removeTag = (tag) => update('tags', listing.tags.filter(t => t !== tag));

  // Curriculum
  const addCurriculumItem = () => {
    if (!newCurriculumItem.title.trim() || !newCurriculumItem.duration.trim()) return;
    update('curriculum', [...listing.curriculum, { ...newCurriculumItem }]);
    setNewCurriculumItem({ title: '', duration: '', level: 'Beginner' });
  };
  const removeCurriculumItem = (idx) =>
    update('curriculum', listing.curriculum.filter((_, i) => i !== idx));

  const handlePublish = () => {
    if (!listing.name || !listing.title || !listing.about || listing.tags.length === 0) {
      Swal.fire({
        icon: 'warning',
        title: 'Incomplete Listing',
        text: 'Please fill in your name, title, bio, and add at least one skill tag before publishing.',
        confirmButtonColor: '#4F46E5',
      });
      return;
    }
    update('isPublished', true);
    Swal.fire({
      icon: 'success',
      title: 'Listing Published! 🎉',
      text: 'Your profile is now live on the Find a Coach page. Students can discover and request sessions with you.',
      confirmButtonColor: '#4F46E5',
    });
  };

  const handleSaveDraft = () => {
    Swal.fire({
      icon: 'success',
      title: 'Draft Saved',
      text: 'Your listing has been saved as a draft.',
      timer: 700,
      showConfirmButton: false,
    });
  };

  // ── Preview Card (mirrors student find-coach card) ──
  const PreviewCard = () => (
    <div className="glass rounded-2xl p-6 flex flex-col hover:border-indigo-500/50 transition-colors max-w-sm">
      <div className="flex items-start gap-4 mb-4">
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${listing.color} flex items-center justify-center text-white font-bold text-2xl shadow-lg shrink-0`}>
          {listing.name.charAt(0) || '?'}
        </div>
        <div>
          <h3 className="font-bold text-lg text-gray-900 dark:text-white">{listing.name || 'Your Name'}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">{listing.title || 'Your Title'}</p>
          <div className="flex items-center gap-1 mt-1 text-sm">
            <FiStar className="text-amber-400 fill-amber-400" size={14} />
            <span className="font-semibold text-gray-900 dark:text-white">New</span>
            <span className="text-gray-400">(0 reviews)</span>
          </div>
        </div>
      </div>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3">
        {listing.about || 'Your bio will appear here...'}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {listing.tags.length > 0
          ? listing.tags.map(tag => (
              <span key={tag} className="px-2.5 py-1 rounded-md bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-100 dark:border-indigo-500/20">
                {tag}
              </span>
            ))
          : <span className="text-xs text-gray-400">No skills added yet</span>
        }
      </div>
      <div className="pt-4 border-t border-gray-100 dark:border-[#2B3544] flex items-center justify-between mt-auto">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">{listing.billingType === 'hourly' ? 'Hourly Rate' : 'Flat Rate'}</p>
          <p className="font-bold text-gray-900 dark:text-white">
            ₦{Number(listing.rate).toLocaleString()}
            <span className="text-xs text-gray-500 font-normal">{listing.billingType === 'hourly' ? '/hr' : '/session'}</span>
          </p>
        </div>
        <span className="px-5 py-2 bg-gray-900 dark:bg-indigo-600 text-white text-sm font-medium rounded-xl cursor-default">
          View Profile
        </span>
      </div>
    </div>
  );

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">My Listing</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Create and manage the profile students see on the Find a Coach page.
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <div className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full ${listing.isPublished ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-500 dark:bg-[#2B3544] dark:text-gray-400'}`}>
            {listing.isPublished ? <FiCheckCircle size={13} /> : <FiAlertCircle size={13} />}
            {listing.isPublished ? 'Published' : 'Draft'}
          </div>
          <button
            onClick={() => setPreview(p => !p)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-[#2B3544] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#2B3544] text-sm font-medium transition-colors"
          >
            {preview ? <FiEyeOff size={15} /> : <FiEye size={15} />}
            {preview ? 'Hide Preview' : 'Preview Card'}
          </button>
          <button onClick={handleSaveDraft} className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 dark:border-[#2B3544] text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#2B3544] text-sm font-medium transition-colors">
            <FiSave size={15} /> Save Draft
          </button>
          <button onClick={handlePublish} className="flex items-center gap-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-colors shadow-sm">
            <FiCheckCircle size={15} /> Publish
          </button>
        </div>
      </div>

      <div className={`grid gap-8 ${preview ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>

        {/* ── Form ── */}
        <div className="space-y-6">

          {/* Basic Info */}
          <div className="glass rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Basic Information</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
                <input
                  value={listing.name}
                  onChange={e => update('name', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  placeholder="e.g. Sarah Jenkins"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Professional Title</label>
                <input
                  value={listing.title}
                  onChange={e => update('title', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  placeholder="e.g. Senior Frontend Developer"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Bio / About You</label>
              <textarea
                rows={4}
                value={listing.about}
                onChange={e => update('about', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm resize-none"
                placeholder="Describe your background, teaching style, and what students will gain from working with you..."
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 flex items-center gap-1"><FiMapPin size={13} /> Location</label>
                <input
                  value={listing.location}
                  onChange={e => update('location', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                  placeholder="e.g. Lagos, Nigeria (Remote)"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Profile Color</label>
                <select
                  value={listing.color}
                  onChange={e => update('color', e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                >
                  {GRADIENT_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Skills / Tags */}
          <div className="glass rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2"><FiTag size={18} /> Skills & Tags</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">These are used by students to search and filter coaches.</p>
            <div className="flex gap-2">
              <input
                value={newTag}
                onChange={e => setNewTag(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                placeholder="e.g. React, Node.js, Figma..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
              />
              <button onClick={addTag} className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors">
                <FiPlusCircle size={18} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2 min-h-[40px]">
              {listing.tags.length === 0
                ? <p className="text-xs text-gray-400">No skills added yet. Press Enter or click + to add.</p>
                : listing.tags.map(tag => (
                    <span key={tag} className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-100 dark:border-indigo-500/20">
                      {tag}
                      <button onClick={() => removeTag(tag)} className="hover:text-red-500 transition-colors ml-0.5">×</button>
                    </span>
                  ))
              }
            </div>
          </div>

          {/* Pricing */}
          <div className="glass rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2"><FiDollarSign size={18} /> Pricing</h2>

            {/* Billing Type Toggle */}
            <div className="flex items-center gap-3">
              <span className={`text-sm font-medium ${listing.billingType === 'hourly' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'}`}>Hourly Rate</span>
              <button
                onClick={() => update('billingType', listing.billingType === 'hourly' ? 'flat_rate' : 'hourly')}
                className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
              >
                {listing.billingType === 'hourly' ? <FiToggleLeft size={32} /> : <FiToggleRight size={32} />}
              </button>
              <span className={`text-sm font-medium ${listing.billingType === 'flat_rate' ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'}`}>Flat Rate Package</span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {listing.billingType === 'hourly' ? 'Rate per Hour (₦)' : 'Package Price (₦)'}
              </label>
              <input
                type="number"
                value={listing.rate}
                onChange={e => update('rate', Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 transition-all text-sm"
                placeholder="e.g. 15000"
              />
            </div>

            {listing.billingType === 'flat_rate' && (
              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-100 dark:border-indigo-500/20">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Duration (months)</label>
                  <input
                    type="number" min="1" max="12"
                    value={listing.packageDetails.durationMonths}
                    onChange={e => updatePackage('durationMonths', Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Days per week</label>
                  <input
                    type="number" min="1" max="7"
                    value={listing.packageDetails.daysPerWeek}
                    onChange={e => updatePackage('daysPerWeek', Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  />
                </div>
                <div className="col-span-2 text-xs text-indigo-700 dark:text-indigo-300">
                  Students must select exactly <strong>{listing.packageDetails.daysPerWeek} day{listing.packageDetails.daysPerWeek > 1 ? 's' : ''}</strong> per week over a <strong>{listing.packageDetails.durationMonths} month</strong> package.
                </div>
              </div>
            )}
          </div>

          {/* Curriculum */}
          <div className="glass rounded-2xl p-6 space-y-4">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2"><FiBook size={18} /> Curriculum / Sessions Offered</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Add the types of sessions you offer. These appear on your profile page.</p>

            {/* Add item */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                value={newCurriculumItem.title}
                onChange={e => setNewCurriculumItem(p => ({ ...p, title: e.target.value }))}
                placeholder="Session title"
                className="col-span-1 sm:col-span-1 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <input
                value={newCurriculumItem.duration}
                onChange={e => setNewCurriculumItem(p => ({ ...p, duration: e.target.value }))}
                placeholder="Duration (e.g. 1.5 hrs)"
                className="px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              />
              <div className="flex gap-2">
                <select
                  value={newCurriculumItem.level}
                  onChange={e => setNewCurriculumItem(p => ({ ...p, level: e.target.value }))}
                  className="flex-1 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-[#2B3544] text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                >
                  {LEVEL_OPTIONS.map(l => <option key={l}>{l}</option>)}
                </select>
                <button onClick={addCurriculumItem} className="px-3 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl transition-colors flex-shrink-0">
                  <FiPlusCircle size={16} />
                </button>
              </div>
            </div>

            {/* Items list */}
            {listing.curriculum.length === 0 ? (
              <p className="text-xs text-gray-400 text-center py-4">No sessions added yet.</p>
            ) : (
              <div className="space-y-2">
                {listing.curriculum.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-100 dark:border-[#2B3544]">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.duration} · {item.level}</p>
                    </div>
                    <button onClick={() => removeCurriculumItem(idx)} className="p-1.5 text-gray-400 hover:text-red-500 transition-colors">
                      <FiTrash2 size={15} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Live Preview ── */}
        {preview && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <FiEye size={15} />
              <span>This is how your card appears to students on <strong className="text-gray-900 dark:text-white">Find a Coach</strong></span>
            </div>
            <PreviewCard />
          </div>
        )}
      </div>
    </div>
  );
}
