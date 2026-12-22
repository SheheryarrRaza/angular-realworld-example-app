import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { ProfileComponent } from './profile.component';
import { Profile } from '../../models/profile.model';
import { ProfileService } from '../../services/profile.service';
import { UserService } from '../../../../core/auth/services/user.service';

describe('ProfileComponent', () => {
  let fixture: ComponentFixture<ProfileComponent>;
  let profileService: {
    get: ReturnType<typeof vi.fn>;
    follow: ReturnType<typeof vi.fn>;
    unfollow: ReturnType<typeof vi.fn>;
  };

  const baseProfile: Profile = {
    username: 'jane',
    bio: 'Writer',
    image: null,
    following: false,
    writtenArticlesCount: 0,
  };

  function render(profile: Profile): HTMLElement {
    profileService.get.mockReturnValue(of(profile));
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  }

  function countText(el: HTMLElement): string | undefined {
    return el.querySelector('.written-articles-count')?.textContent?.trim();
  }

  beforeEach(() => {
    profileService = { get: vi.fn(), follow: vi.fn(), unfollow: vi.fn() };
    TestBed.configureTestingModule({
      imports: [ProfileComponent],
      providers: [
        provideRouter([]),
        { provide: ProfileService, useValue: profileService },
        { provide: UserService, useValue: { currentUser: of(null), isAuthenticated: of(true) } },
      ],
    });
    fixture = TestBed.createComponent(ProfileComponent);
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('shows "0 articles" when writtenArticlesCount is 0', () => {
    const el = render({ ...baseProfile, writtenArticlesCount: 0 });

    expect(countText(el)).toBe('0 articles');
  });

  it('shows "1 article" when writtenArticlesCount is 1', () => {
    const el = render({ ...baseProfile, writtenArticlesCount: 1 });

    expect(countText(el)).toBe('1 article');
  });

  it('shows "2 articles" when writtenArticlesCount is 2', () => {
    const el = render({ ...baseProfile, writtenArticlesCount: 2 });

    expect(countText(el)).toBe('2 articles');
  });

  it('keeps the count on the page after following returns a profile with the count', () => {
    const el = render({ ...baseProfile, writtenArticlesCount: 2 });
    profileService.follow.mockReturnValue(of({ ...baseProfile, following: true, writtenArticlesCount: 2 }));

    el.querySelector<HTMLButtonElement>('app-follow-button button')?.click();
    fixture.detectChanges();

    expect(countText(el)).toBe('2 articles');
    expect(el.querySelector('app-follow-button button')?.textContent).toContain('Unfollow');
  });
});
