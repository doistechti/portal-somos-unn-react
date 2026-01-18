import { X, Linkedin, Instagram, Mail, Globe, Briefcase, MapPin, Calendar } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export interface MemberData {
  name: string;
  role: string;
  company: string;
  image: string;
  bio: string;
  companyDescription: string;
  location: string;
  memberSince: string;
  expertise: string[];
  social: {
    linkedin?: string;
    instagram?: string;
    email?: string;
    website?: string;
  };
}

interface MemberProfileProps {
  member: MemberData;
  onClose: () => void;
}

export function MemberProfile({ member, onClose }: MemberProfileProps) {
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-sm">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Header with close button */}
          <div className="relative h-48 bg-gradient-to-r from-blue-600 to-purple-600">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center transition-colors"
            >
              <X className="text-white" size={24} />
            </button>
            
            {/* Profile image */}
            <div className="absolute -bottom-16 left-8">
              <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-xl">
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="pt-20 px-8 pb-8">
            {/* Basic info */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                {member.name}
              </h2>
              <p className="text-xl text-gray-600 mb-1">
                {member.role}
              </p>
              <div className="flex items-center gap-2 text-blue-600 font-semibold">
                <Briefcase size={18} />
                <span>{member.company}</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-3 mb-8">
              {member.social.linkedin && (
                <a
                  href={member.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Linkedin size={18} />
                  <span>LinkedIn</span>
                </a>
              )}
              {member.social.instagram && (
                <a
                  href={member.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2"
                >
                  <Instagram size={18} />
                  <span>Instagram</span>
                </a>
              )}
              {member.social.email && (
                <a
                  href={`mailto:${member.social.email}`}
                  className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition-colors flex items-center gap-2"
                >
                  <Mail size={18} />
                  <span>Email</span>
                </a>
              )}
              {member.social.website && (
                <a
                  href={member.social.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
                >
                  <Globe size={18} />
                  <span>Website</span>
                </a>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Left column */}
              <div className="space-y-6">
                {/* Bio */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Sobre
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Additional info */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-gray-600">
                    <MapPin size={18} className="text-blue-600" />
                    <span>{member.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600">
                    <Calendar size={18} className="text-blue-600" />
                    <span>Membro desde {member.memberSince}</span>
                  </div>
                </div>

                {/* Expertise */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Áreas de Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {member.expertise.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right column */}
              <div>
                {/* Company info */}
                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-100">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Sobre a {member.company}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {member.companyDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <p className="text-gray-600 mb-4">
                Quer conectar com {member.name.split(' ')[0]}?
              </p>
              <button className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full hover:opacity-90 transition-opacity font-semibold">
                Enviar mensagem
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
