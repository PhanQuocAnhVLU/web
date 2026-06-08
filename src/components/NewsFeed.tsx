'use client';

import { useState } from 'react';
import { mockNews, CATEGORIES } from '../data/mockNews';
import NewsCard from './NewsCard';
import styles from './NewsFeed.module.css';

export default function NewsFeed() {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredNews = activeCategory === 'All' 
    ? mockNews 
    : mockNews.filter(news => news.category === activeCategory);

  return (
    <section className={styles.feedSection}>
      <div className={styles.filterContainer}>
        <button 
          className={`${styles.filterBtn} ${activeCategory === 'All' ? styles.active : ''}`}
          onClick={() => setActiveCategory('All')}
        >
          Tất cả
        </button>
        {CATEGORIES.map(category => (
          <button 
            key={category}
            className={`${styles.filterBtn} ${activeCategory === category ? styles.active : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {filteredNews.map(article => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>

      {filteredNews.length === 0 && (
        <div className={styles.emptyState}>
          Không tìm thấy bài viết nào trong danh mục này.
        </div>
      )}
    </section>
  );
}
