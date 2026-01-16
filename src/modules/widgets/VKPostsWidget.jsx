/* ========= src/modules/widgets/VKPostsWidget.jsx ========= */
import React, { useState, useEffect } from 'react';
import { getVKPosts, formatPostDate } from '../../api/vk';
import { useLocalization } from '../../localization';

export const VKPostsWidget = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { t } = useLocalization();

  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getVKPosts(3); // Загружаем 3 последних поста
        setPosts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadPosts();
    
    // Обновляем посты каждые 5 минут
    const interval = setInterval(loadPosts, 5 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-sm text-text-muted">{t('vk.loading')}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-sm text-red-400">{t('vk.error')}</div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="flex items-center justify-center p-4">
        <div className="text-sm text-text-muted">{t('vk.noData')}</div>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-64 overflow-y-auto">
      {posts.map(post => (
        <div key={post.id} className="bg-military-700 rounded-lg p-3 border border-military-600 hover:border-military-olive transition-colors duration-200">
          <div className="text-xs text-text-muted mb-1">
            {post.author} • {formatPostDate(post.date)}
          </div>
          <div className="text-sm text-text-secondary leading-relaxed mb-2">
            {post.text.length > 120 
              ? `${post.text.substring(0, 120)}...` 
              : post.text
            }
          </div>
          <div className="flex items-center space-x-4 text-xs text-text-muted">
            <span>❤️ {post.likes}</span>
            <span>🔄 {post.reposts}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

