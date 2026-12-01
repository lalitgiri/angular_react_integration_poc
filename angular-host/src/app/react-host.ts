import { AfterViewInit, Component, ElementRef, OnDestroy, inject, viewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';

interface ReactRemote {
  mount(el: Element, opts: { basename: string; onNavigate?: (url: string) => void }): void;
  unmount(el: Element): void;
}

const BUNDLE = '/react-app/react-app';
let remotePromise: Promise<ReactRemote> | undefined;

function loadRemote(): Promise<ReactRemote> {
  if (!document.querySelector('link[data-react-app]')) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `${BUNDLE}.css`;
    link.dataset['reactApp'] = '';
    document.head.appendChild(link);
  }
  // Variable URL so the Angular build leaves this as a native runtime import.
  remotePromise ??= import(/* @vite-ignore */ `${BUNDLE}.js`);
  return remotePromise;
}

@Component({
  selector: 'app-react-host',
  template: '<div #container></div>',
})
export class ReactHostComponent implements AfterViewInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly container = viewChild.required<ElementRef<HTMLElement>>('container');
  private el?: HTMLElement;
  private remote?: ReactRemote;
  private destroyed = false;
  private lastFromReact = '';
  private sub?: Subscription;

  async ngAfterViewInit() {
    this.el = this.container().nativeElement;
    const remote = await loadRemote();
    if (this.destroyed) return;
    this.remote = remote;
    // Angular-initiated navigation inside /react (e.g. the navbar link): pushState is
    // invisible to React Router, so fire popstate to make it re-read the location.
    this.sub = this.router.events.subscribe((e) => {
      if (e instanceof NavigationEnd && e.urlAfterRedirects !== this.lastFromReact) {
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    });
    remote.mount(this.el, {
      basename: '/react',
      // React Router uses pushState, which Angular can't see; mirror the URL
      // into Angular's router state without touching browser history.
      onNavigate: (url) => {
        const target = '/react' + url;
        this.lastFromReact = target;
        if (target !== this.router.url) {
          this.router.navigateByUrl(target, { skipLocationChange: true });
        }
      },
    });
  }

  ngOnDestroy() {
    this.destroyed = true;
    this.sub?.unsubscribe();
    if (this.el) this.remote?.unmount(this.el);
  }
}
