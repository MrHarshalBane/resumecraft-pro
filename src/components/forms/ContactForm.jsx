import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateContact } from '../../redux/resumeSlice';
import { User, Mail, Phone, MapPin, Globe, Image } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../icons/SocialIcons';

export default function ContactForm() {
  const dispatch = useDispatch();
  const contact = useSelector((state) => state.resume.contact);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateContact({ [name]: value }));
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-slate-200 pb-3">
        <h2 className="text-lg font-bold text-slate-800">Personal & Contact Information</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Enter your basic contact information and professional summary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* First Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">First Name *</label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              name="firstName"
              value={contact.firstName || ''}
              onChange={handleChange}
              placeholder="e.g. Alex"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Last Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Last Name *</label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              name="lastName"
              value={contact.lastName || ''}
              onChange={handleChange}
              placeholder="e.g. Morgan"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Professional Title */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1">Professional Title / Headline</label>
          <input
            type="text"
            name="title"
            value={contact.title || ''}
            onChange={handleChange}
            placeholder="e.g. Senior Full Stack Software Engineer"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="email"
              name="email"
              value={contact.email || ''}
              onChange={handleChange}
              placeholder="e.g. alex@example.com"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Phone */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="tel"
              name="phone"
              value={contact.phone || ''}
              onChange={handleChange}
              placeholder="e.g. +1 (555) 234-5678"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* City */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">City</label>
          <div className="relative">
            <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              name="city"
              value={contact.city || ''}
              onChange={handleChange}
              placeholder="e.g. San Francisco"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* State / Province */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">State / Province</label>
          <input
            type="text"
            name="state"
            value={contact.state || ''}
            onChange={handleChange}
            placeholder="e.g. CA"
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />
        </div>

        {/* LinkedIn */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">LinkedIn Profile</label>
          <div className="relative">
            <LinkedinIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="url"
              name="linkedin"
              value={contact.linkedin || ''}
              onChange={handleChange}
              placeholder="https://linkedin.com/in/username"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* GitHub */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">GitHub Profile</label>
          <div className="relative">
            <GithubIcon className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="url"
              name="github"
              value={contact.github || ''}
              onChange={handleChange}
              placeholder="https://github.com/username"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Portfolio / Website */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Portfolio / Website</label>
          <div className="relative">
            <Globe className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="url"
              name="portfolio"
              value={contact.portfolio || ''}
              onChange={handleChange}
              placeholder="https://yourportfolio.dev"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Photo URL */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Profile Photo URL (Optional)</label>
          <div className="relative">
            <Image className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="url"
              name="photoUrl"
              value={contact.photoUrl || ''}
              onChange={handleChange}
              placeholder="https://.../photo.jpg"
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Summary */}
        <div className="md:col-span-2">
          <label className="block text-xs font-semibold text-slate-700 mb-1">Professional Summary / Objective</label>
          <textarea
            name="summary"
            rows={4}
            value={contact.summary || ''}
            onChange={handleChange}
            placeholder="Write a concise 2-4 sentence summary highlighting your core strengths, experience, and achievements..."
            className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none leading-relaxed"
          />
        </div>
      </div>
    </div>
  );
}
