'use client';
import { useEffect } from 'react';

export default function ScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          entry.target.classList.remove('opacity-0');
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -60px 0px'
    });

    setTimeout(() => {
      const elements = document.querySelectorAll('.card, .card-hover');
      elements.forEach((el) => {
        if (!el.classList.contains('animate-fade-in-up')) {
          el.classList.add('opacity-0');
          el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          observer.observe(el);
        }
      });
    }, 150);

    return () => observer.disconnect();
  }, []);

  return null;
}
