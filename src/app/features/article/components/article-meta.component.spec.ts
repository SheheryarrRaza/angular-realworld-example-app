import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ArticleMetaComponent } from './article-meta.component';
import { Article } from '../models/article.model';

describe('ArticleMetaComponent', () => {
  let fixture: ComponentFixture<ArticleMetaComponent>;

  const baseArticle: Article = {
    slug: 'hello-world',
    title: 'Hello world',
    description: 'A description',
    body: 'Body',
    tagList: [],
    createdAt: '2026-11-05T00:00:00Z',
    updatedAt: '2026-11-05T00:00:00Z',
    favorited: false,
    favoritesCount: 7,
    author: { username: 'jane', bio: null, image: null, following: false },
  };

  function render(article: Article): HTMLElement {
    fixture.componentRef.setInput('article', article);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ArticleMetaComponent],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(ArticleMetaComponent);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('shows "0 words" when wordCount is 0', () => {
    const el = render({ ...baseArticle, wordCount: 0 });

    expect(el.querySelector('.word-count')?.textContent?.trim()).toBe('0 words');
  });

  it('shows "1 word" when wordCount is 1', () => {
    const el = render({ ...baseArticle, wordCount: 1 });

    expect(el.querySelector('.word-count')?.textContent?.trim()).toBe('1 word');
  });

  it('shows "5 words" when wordCount is 5', () => {
    const el = render({ ...baseArticle, wordCount: 5 });

    expect(el.querySelector('.word-count')?.textContent?.trim()).toBe('5 words');
  });

  it('shows no word count when wordCount is undefined', () => {
    const el = render({ ...baseArticle });

    expect(el.querySelector('.word-count')).toBeNull();
  });
});
