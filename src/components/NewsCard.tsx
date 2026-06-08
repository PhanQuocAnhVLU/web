'use client';

import styles from './NewsCard.module.css';
import { NewsArticle } from '../data/mockNews';
import { useState } from 'react';

export default function NewsCard({ article }: { article: NewsArticle }) {
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={article.imageUrl} 
          alt={article.title} 
          className={styles.image}
        />
        <div className={styles.categoryBadge}>{article.category}</div>
        <button 
          className={`${styles.bookmarkBtn} ${isBookmarked ? styles.bookmarked : ''}`}
          onClick={(e) => {
            e.preventDefault();
            setIsBookmarked(!isBookmarked);
          }}
          title={isBookmarked ? "Bỏ lưu" : "Lưu bài viết"}
        >
          {isBookmarked ? '★' : '☆'}
        </button>
      </div>
      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{article.author}</span>
          <span>•</span>
          <span>{new Date(article.publishedAt).toLocaleDateString('vi-VN')}</span>
          <span>•</span>
          <span>{article.readTime}</span>
        </div>
        <h2 className={styles.title}>{article.title}</h2>
        <p className={styles.excerpt}>{article.excerpt}</p>
        <a href="#" className={styles.readMore}>Đọc tiếp →</a>
      </div>
    </article>
  );
}
