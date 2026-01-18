import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function InstagramFeed() {
  const posts = [
    {
      image: 'https://images.unsplash.com/photo-1698047681820-f26b00b6c639?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjBoYW5kc2hha2V8ZW58MXx8fHwxNzY4MDc0ODcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      likes: 234,
      comments: 18,
      caption: 'Novas conexões que geram resultados! 🤝✨'
    },
    {
      image: 'https://images.unsplash.com/photo-1758691737584-a8f17fb34475?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY2VsZWJyYXRpb24lMjBzdWNjZXNzfGVufDF8fHx8MTc2ODA4NDIxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      likes: 456,
      comments: 32,
      caption: 'Celebrando conquistas juntos! 🎉'
    },
    {
      image: 'https://images.unsplash.com/photo-1764304472637-a51608cab6f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBuZXR3b3JraW5nJTIwY2FzdWFsfGVufDF8fHx8MTc2ODA4NDIxNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      likes: 189,
      comments: 12,
      caption: 'Café + networking = oportunidades ☕💼'
    },
    {
      image: 'https://images.unsplash.com/photo-1765438863717-49fca900f861?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3Jrc2hvcCUyMHRyYWluaW5nJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzY4MDg0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      likes: 312,
      comments: 24,
      caption: 'Workshop transformador ontem! 📚🚀'
    },
    {
      image: 'https://images.unsplash.com/photo-1631885629436-0f2a722ced01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjB0YWxraW5nJTIwZXZlbnR8ZW58MXx8fHwxNzY4MDg0MjE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      likes: 278,
      comments: 21,
      caption: 'Conversas que transformam negócios 💡'
    },
    {
      image: 'https://images.unsplash.com/photo-1762968269894-1d7e1ce8894e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByZXNlbnRhdGlvbiUyMHNwZWFrZXJ8ZW58MXx8fHwxNzY4MDQ4NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      likes: 425,
      comments: 37,
      caption: 'Palestrante incrível compartilhando insights 🎤'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 rounded-xl flex items-center justify-center">
              <Instagram className="text-white" size={24} />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              @somosunn
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            Acompanhe nossos eventos, histórias e momentos da comunidade
          </p>
        </div>

        {/* Instagram Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-8">
            {posts.map((post, index) => (
              <a
                key={index}
                href="https://instagram.com/somosunn"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-lg bg-gray-100"
              >
                <ImageWithFallback
                  src={post.image}
                  alt={`Post do Instagram ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 p-4">
                  {/* Stats */}
                  <div className="flex items-center gap-6 text-white">
                    <div className="flex items-center gap-2">
                      <Heart size={24} fill="white" />
                      <span className="font-semibold text-lg">{post.likes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle size={24} fill="white" />
                      <span className="font-semibold text-lg">{post.comments}</span>
                    </div>
                  </div>
                  
                  {/* Caption */}
                  <p className="text-white text-sm text-center line-clamp-2 px-2">
                    {post.caption}
                  </p>
                  
                  {/* View icon */}
                  <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                    <ExternalLink size={20} className="text-white" />
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="https://instagram.com/somosunn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-br from-purple-600 via-pink-600 to-orange-500 text-white rounded-full hover:opacity-90 transition-opacity font-semibold"
            >
              <Instagram size={24} />
              <span>Siga @somosunn no Instagram</span>
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-gray-600">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">5.2K</div>
              <div className="text-sm">Seguidores</div>
            </div>
            <div className="w-px h-10 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">250+</div>
              <div className="text-sm">Posts</div>
            </div>
            <div className="w-px h-10 bg-gray-300"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">12K+</div>
              <div className="text-sm">Curtidas/mês</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
