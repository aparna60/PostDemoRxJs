import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Observable, of, map, mergeMap, reduce, tap, Subject, BehaviorSubject, timer, takeUntil, scan, startWith, filter, combineLatest, forkJoin, debounceTime, distinctUntilChanged, switchMap, switchAll, delay, mergeAll, exhaustAll, concatAll, combineLatestAll, exhaustMap, concatMap, catchError, retryWhen, retry } from 'rxjs';

export interface Post {
  id: number;
  title: string;
  active: boolean;
  comments: Comment[];
  author?: string;
}
export interface Comment {
  id: number;
  text: string;
  likes: number;
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'PostDemoRxJs';
  minimumLikedComments: Comment[] = [];

  POSTS: Observable<Post[]> = of([
    {
      id: 1,
      title: 'RxJS Basics',
      active: true,
      comments: [
        { id: 101, text: 'Great explanation!', likes: 3 },
        { id: 102, text: 'Could use more examples', likes: 0 },
        { id: 103, text: 'Helped me a lot, thanks!', likes: 5 },
        { id: 104, text: 'What about error handling?', likes: 2 },
        { id: 105, text: 'Nice intro for beginners.', likes: 4 },
      ],
      author: 'Alice',
    },
    {
      id: 2,
      title: 'Understanding Observables',
      active: true,
      comments: [
        { id: 201, text: 'Crystal clear!', likes: 6 },
        { id: 202, text: 'How do observables differ from promises?', likes: 3 },
        { id: 203, text: 'Loved the diagrams.', likes: 2 },
        {
          id: 204,
          text: 'Can you add a comparison with async/await?',
          likes: 1,
        },
        { id: 205, text: 'This was very helpful.', likes: 4 },
      ],
      author: 'Bob',
    },
    {
      id: 3,
      title: 'Subjects and Multicasting',
      active: false,
      comments: [
        { id: 301, text: 'Subjects always confuse me 😅', likes: 5 },
        { id: 302, text: 'Thanks for breaking it down!', likes: 7 },
        { id: 303, text: 'More real-world use cases would be nice.', likes: 1 },
        { id: 304, text: 'This clarified multicasting.', likes: 2 },
        { id: 305, text: 'Bookmarked for later.', likes: 3 },
      ],
      author: 'Charlie',
    },
    {
      id: 4,
      title: 'RxJS Operators Deep Dive',
      active: true,
      comments: [
        { id: 401, text: 'map vs switchMap finally makes sense!', likes: 9 },
        { id: 402, text: 'I always forget mergeMap 😅', likes: 4 },
        { id: 403, text: 'Would love a cheatsheet.', likes: 2 },
        { id: 404, text: 'Very practical examples.', likes: 3 },
        { id: 405, text: 'Saved me hours of confusion.', likes: 6 },
      ],
      author: 'Dana',
    },
    {
      id: 5,
      title: 'Error Handling in RxJS',
      active: true,
      comments: [
        { id: 501, text: 'catchError is powerful!', likes: 7 },
        { id: 502, text: 'What about retry strategies?', likes: 4 },
        { id: 503, text: 'Thanks for covering this.', likes: 5 },
        { id: 504, text: 'Examples were spot on.', likes: 3 },
        { id: 505, text: 'Exactly what I needed.', likes: 2 },
      ],
      author: 'Eve',
    },
    {
      id: 6,
      title: 'RxJS in Angular',
      active: false,
      comments: [
        { id: 601, text: 'Async pipe is a lifesaver!', likes: 8 },
        { id: 602, text: 'How to manage memory leaks?', likes: 5 },
        { id: 603, text: 'I use this daily in my project.', likes: 6 },
        { id: 604, text: 'Unsubscribing is tricky sometimes.', likes: 3 },
        { id: 605, text: 'This is gold!', likes: 7 },
      ],
      author: 'Frank',
    },
  ]);
  //----------------Common RxJx Operators--------------------------------

  // ---------------- LEVEL 1 ----------------
  getPostsByAuthor(author: string) {
    this.POSTS.pipe(
      map((posts) => posts.filter((p) => p.author === author))
    ).subscribe((res) => console.log('Posts by author:', res));
  }
  getActivePosts() {
    this.POSTS.pipe(map((posts) => posts.filter((p) => p.active))).subscribe(
      (res) => console.log('Active posts:', res)
    );
  }
  getPostTitles() {
    this.POSTS.pipe(map((posts) => posts.map((p) => p.title))).subscribe(
      (res) => console.log('Titles:', res)
    );
  }
  getAuthors() {
    this.POSTS.pipe(map((posts) => posts.map((p) => p.author))).subscribe(
      (res) => console.log('Authors:', res)
    );
  }
  getPostCount() {
    this.POSTS.pipe(map((posts) => posts.length)).subscribe((res) =>
      console.log('Total posts:', res)
    );
  }
  // ---------------- LEVEL 2 ----------------
  getActivePostsWithManyComments() {
    this.POSTS.pipe(
      map((posts) => posts.filter((p) => p.active && p.comments.length > 3))
    ).subscribe((res) => console.log('Active posts with >3 comments:', res));
  }
  getPopularComments(minLikes: number = 2) {
    this.POSTS.pipe(
      map((posts) => posts.flatMap((p) => p.comments)),
      map((comments) => comments.filter((c) => c.likes >= minLikes))
    ).subscribe((res) => console.log('Popular comments:', res));
  }
  getTotalCommentCount() {
    this.POSTS.pipe(
      map((posts) => posts.reduce((sum, p) => sum + p.comments.length, 0))
    ).subscribe((res) => console.log('Total comments:', res));
  }
  getMostLikedComment() {
    this.POSTS.pipe(
      map((posts) => posts.flatMap((p) => p.comments)),
      map((comments) => comments.reduce((a, b) => (a.likes > b.likes ? a : b)))
    ).subscribe((res) => console.log('Most liked comment:', res));
  }
  getAuthorsRankedByCommentLikes() {
    this.POSTS.pipe(
      map((posts) => {
        const totals = posts.map((p) => ({
          author: p.author,
          likes: p.comments.reduce((s, c) => s + c.likes, 0),
        }));
        return totals.sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0));
      })
    ).subscribe((res) => console.log('Ranked authors:', res));
  }
  // // ---------------- LEVEL 3 ----------------
  getTopComments(limit: number = 3) {
    this.POSTS.pipe(
      map((posts) => posts.flatMap((p) => p.comments)),
      map((comments) =>
        comments.sort((a, b) => b.likes - a.likes).slice(0, limit)
      )
    ).subscribe((res) => console.log('Top comments:', res));
  }
  getCommentsGroupedByAuthor() {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({ author: p.author, comments: p.comments }))
      )
    ).subscribe((res) => console.log('Grouped by author:', res));
  }
  getActivePostsByAuthor(author: string) {
    this.POSTS.pipe(
      map((posts) => posts.filter((p) => p.active && p.author === author))
    ).subscribe((res) => console.log('Active posts by author:', res));
  }
  getPostsWithAvgLikes() {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({
          title: p.title,
          avgLikes:
            p.comments.reduce((s, c) => s + c.likes, 0) / p.comments.length,
        }))
      )
    ).subscribe((res) => console.log('Posts avg likes:', res));
  }
  getAuthorWithMostComments() {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({ author: p.author, comments: p.comments.length }))
      ),
      map((arr) => arr.reduce((a, b) => (a.comments > b.comments ? a : b)))
    ).subscribe((res) => console.log('Author with most comments:', res));
  }
  // ---------------- LEVEL 4 ----------------
  streamAllComments() {
    this.POSTS.pipe(
      mergeMap((posts) => posts),
      mergeMap((post) => post.comments)
    ).subscribe((comment) => console.log('Comment:', comment));
  }
  getTotalLikes() {
    this.POSTS.pipe(
      map((posts) => posts.flatMap((p) => p.comments)),
      map((comments) => comments.reduce((s, c) => s + c.likes, 0))
    ).subscribe((res) => console.log('Total likes:', res));
  }
  getMostActiveAuthor() {
    this.POSTS.pipe(
      map((posts) => {
        const counts: Record<string, number> = {};
        posts.forEach(
          (p) =>
            (counts[p.author ?? 'Unknown'] =
              (counts[p.author ?? 'Unknown'] ?? 0) + 1)
        );
        return Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
      })
    ).subscribe((res) => console.log('Most active author:', res));
  }
  getCommentsByPopularity() {
    this.POSTS.pipe(
      map((posts) => posts.flatMap((p) => p.comments)),
      map((comments) => ({
        popular: comments.filter((c) => c.likes >= 5),
        others: comments.filter((c) => c.likes < 5),
      }))
    ).subscribe((res) => console.log('Grouped comments:', res));
  }
  getPostTitlesWithCommentCounts() {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({ title: p.title, count: p.comments.length }))
      )
    ).subscribe((res) => console.log('Titles with counts:', res));
  }
  // ---------------- LEVEL 5 ----------------
  getTopAuthorByAvgLikes() {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({
          author: p.author,
          avgLikes:
            p.comments.reduce((s, c) => s + c.likes, 0) / p.comments.length,
        }))
      ),
      map((arr) => arr.sort((a, b) => (b.avgLikes ?? 0) - (a.avgLikes ?? 0))[0])
    ).subscribe((res) => console.log('Top author by avg likes:', res));
  }
  rankPostsByTotalLikes() {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({
          title: p.title,
          likes: p.comments.reduce((s, c) => s + c.likes, 0),
        }))
      ),
      map((arr) => arr.sort((a, b) => b.likes - a.likes))
    ).subscribe((res) => console.log('Ranked posts:', res));
  }
  getTopAuthorsByComments(limit: number = 2) {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({ author: p.author, count: p.comments.length }))
      ),
      map((arr) => arr.sort((a, b) => b.count - a.count).slice(0, limit))
    ).subscribe((res) => console.log('Top authors by comments:', res));
  }
  groupCommentsByLikesRange() {
    this.POSTS.pipe(
      map((posts) => posts.flatMap((p) => p.comments)),
      map((comments) => ({
        low: comments.filter((c) => c.likes <= 2),
        medium: comments.filter((c) => c.likes >= 3 && c.likes <= 5),
        high: comments.filter((c) => c.likes > 5),
      }))
    ).subscribe((res) => console.log('Grouped by range:', res));
  }
  getPostWithHighestAvgLikes() {
    this.POSTS.pipe(
      map((posts) =>
        posts.map((p) => ({
          title: p.title,
          avgLikes:
            p.comments.reduce((s, c) => s + c.likes, 0) / p.comments.length,
        }))
      ),
      map((arr) => arr.sort((a, b) => b.avgLikes - a.avgLikes)[0])
    ).subscribe((res) => console.log('Post with highest avg likes:', res));
  }

  // ---------------- DESTRUCTURING ----------------

  // (Intermediate 4/5) Extract properties from object
  showUserInfo() {
    const user = { id: 1, name: 'Alice', role: 'Admin' };
    const { name, role } = user; // destructure object
    console.log(`User: ${name}, Role: ${role}`);
  }

  // (Advanced 5/5) Nested destructuring with arrays + objects
  getTopBook() {
    const books = [
      { title: 'Angular Deep Dive', rating: 4.5 },
      { title: 'RxJS Mastery', rating: 4.9 },
      { title: 'TypeScript Advanced', rating: 4.7 },
    ];

    const [first, second, ...others] = books; // array destructure
    const { title: topTitle, rating: topRating } = second; // object destructure

    console.log(`Top Book: ${topTitle} (Rating: ${topRating})`);
    console.log('Other Books:', others);
  }

//----------------Additional Operators
// ---------------------- Operator Playground ----------------------

// 🔹 retry, throw , delay, scan, catchError
unstableRequest() {
  const unstableApi$ =
    Math.random() > 0.5
      ? this.POSTS
      : new Observable<Post[]>((subscriber) => {
          // directly throw → stream fails immediately
          throw new Error('Boom!');
        });

  unstableApi$
    .pipe(
      retry({
        count: 2, // retry max 2 times
        delay: (_error, retryCount) => timer(retryCount * 1000), // backoff 1s, 2s
      }),
      catchError((err) => {
        console.error('Request failed even after retries:', err.message);
        return of([]); // fallback value
      })
    )
    .subscribe((res) => console.log('unstableRequest result:', res));
}

// 🔹 concatMap — preserve order
concatExample() {
  of('A', 'B', 'C')
    .pipe(
      concatMap((letter) => timer(1000).pipe(map(() => `Processed ${letter}`)))
    )
    .subscribe(console.log);
}

// 🔹 mergeMap — concurrent execution
mergeExample() {
  of('A', 'B', 'C')
    .pipe(
      mergeMap((letter) => timer(1000).pipe(map(() => `Processed ${letter}`)))
    )
    .subscribe(console.log);
}

// 🔹 switchMap — cancel previous
switchExample() {
  timer(0, 1000)
    .pipe(
      switchMap((val) =>
        of(`Switching to request ${val}`).pipe(delay(500))
      )
    )
    .subscribe(console.log);
}

// 🔹 exhaustMap — ignore new until current completes
exhaustExample() {
  timer(0, 500)
    .pipe(
      exhaustMap((val) =>
        of(`Exhaust handling ${val}`).pipe(delay(1000))
      )
    )
    .subscribe(console.log);
}

// 🔹 combineLatestAll
combineLatestAllExample() {
  const source$ = of(
    timer(1000).pipe(map(() => 'A')),
    timer(2000).pipe(map(() => 'B'))
  );

  source$
    .pipe(combineLatestAll())
    .subscribe((val) => console.log('combineLatestAll:', val));
}

// 🔹 concatAll
concatAllExample() {
  const source$ = of(
    of('One').pipe(delay(1000)),
    of('Two').pipe(delay(500))
  );

  source$.pipe(concatAll()).subscribe((val) => console.log('concatAll:', val));
}

// 🔹 exhaustAll
exhaustAllExample() {
  const source$ = of(
    of('First').pipe(delay(1000)),
    of('Second').pipe(delay(500))
  );

  source$.pipe(exhaustAll()).subscribe((val) => console.log('exhaustAll:', val));
}

// 🔹 mergeAll
mergeAllExample() {
  const source$ = of(
    of('One').pipe(delay(1000)),
    of('Two').pipe(delay(500))
  );

  source$.pipe(mergeAll()).subscribe((val) => console.log('mergeAll:', val));
}

// 🔹 switchAll
switchAllExample() {
  const source$ = of(
    of('First').pipe(delay(1000)),
    of('Second').pipe(delay(500))
  );

  source$.pipe(switchAll()).subscribe((val) => console.log('switchAll:', val));
}

// 🔹 debounceTime & distinctUntilChanged
liveSearchExample(searchTerms$: Observable<string>) {
  searchTerms$
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term) =>
        this.POSTS.pipe(map((posts) => posts.filter((p) => p.title.includes(term))))
      )
    )
    .subscribe((results) => console.log('Search results:', results));
}

// 🔹 forkJoin
forkJoinExample() {
  const comments$ = of([
    { id: 1, text: 'Cool', likes: 3 },
    { id: 2, text: 'Nice', likes: 5 },
  ]);

  forkJoin([this.POSTS, comments$])
    .pipe(map(([posts, comments]) => ({ posts, comments })))
    .subscribe((res) => console.log('forkJoin result:', res));
}

// 🔹 combineLatest
combineLatestExample() {
  const minLikes$ = of(2);
  const author$ = of('Alice');

  combineLatest([this.POSTS, minLikes$, author$])
    .pipe(
      map(([posts, minLikes, author]) =>
        posts.filter((p) => p.author === author && p.comments.some((c) => c.likes >= minLikes))
      )
    )
    .subscribe((res) => console.log('combineLatest result:', res));
}

// 🔹 map, filter
mapFilterExample() {
  this.POSTS.pipe(
    map((posts) => posts.map((p) => p.title)),
    filter((titles) => titles.length > 0)
  ).subscribe((titles) => console.log('Titles:', titles));
}

// 🔹 scan, startWith
scanExample() {
  of(1, 2, 3)
    .pipe(scan((acc, val) => acc + val, 0), startWith(0))
    .subscribe((sum) => console.log('Running sum:', sum));
}

// 🔹 timer, takeUntil
timerExample() {
  timer(0, 1000)
    .pipe(takeUntil(timer(4000)))
    .subscribe((val) => console.log('Timer tick:', val));
}

// 🔹 Subject & BehaviorSubject
subjectExample() {
  const sub = new Subject<number>();
  sub.subscribe((val) => console.log('Sub 1:', val));
  sub.next(1);
  sub.next(2);
}

behaviorSubjectExample() {
  const bsub = new BehaviorSubject<number>(0);
  bsub.subscribe((val) => console.log('Sub 1:', val));
  bsub.next(1);
  bsub.next(2);
  bsub.subscribe((val) => console.log('Sub 2 (late):', val));
}

// 🔹 Immutability demo
immutabilityExample() {
  this.POSTS.pipe(
    map((posts) =>
      posts.map((p) => ({ ...p, title: p.title.toUpperCase() })) // copy, not mutate
    )
  ).subscribe((newPosts) => console.log('Immutable posts:', newPosts));
}


  // ---------------- DESTRUCTURING ----------------

  // (Intermediate 4/5) Get first comment and its author using destructuring
  getFirstCommentWithAuthor() {
    this.POSTS.pipe(
      map((posts) => {
        const [firstPost, ...rest] = posts; // array destructuring
        const { author, comments } = firstPost; // object destructuring
        const [firstComment] = comments;
        return { author, firstComment };
      })
    ).subscribe((res) => console.log('First comment with author:', res));
  }

  // (Advanced 5/5) Find most liked comment using destructuring in reduce
  getMostLikedCommentDestructured() {
    this.POSTS.pipe(
      map((posts) => posts.flatMap((p) => p.comments)),
      map((comments) =>
        comments.reduce((top, current) => {
          const { likes: topLikes } = top; // destructure likes
          const { likes: currLikes } = current;
          return currLikes > topLikes ? current : top;
        })
      )
    ).subscribe((res) =>
      console.log('Most liked comment (destructured):', res)
    );
  }

  // ---------------- SPREAD ----------------

  // (Intermediate 4/5) Merge arrays
  mergeArrays() {
    const arr1 = [1, 2, 3];
    const arr2 = [4, 5];
    const merged = [...arr1, ...arr2, 6]; // spread arrays
    console.log('Merged array:', merged);
  }

  // (Advanced 5/5) Clone object and override property
  cloneAndModifyObject() {
    const original = { id: 1, name: 'Alice', active: true };
    const clone = { ...original, active: false, role: 'Admin' }; // spread + override
    console.log('Original:', original);
    console.log('Clone with overrides:', clone);
  }

  // ---------------- SPREAD ----------------

  // (Intermediate 4/5) Get all titles plus an extra custom title
  getAllTitlesWithExtra() {
    this.POSTS.pipe(
      map((posts) => [...posts.map((p) => p.title), 'Custom Extra Title'])
    ).subscribe((res) => console.log('Titles with extra:', res));
  }

  // (Advanced 5/5) Merge comments from all posts into a single "super post"
  getSuperPost() {
    this.POSTS.pipe(
      map((posts) => {
        const allComments = posts.flatMap((p) => [...p.comments]); // spread each comments array
        return {
          id: 999,
          title: 'Super Post',
          active: true,
          comments: [...allComments], // merge
          author: 'System',
        };
      })
    ).subscribe((res) => console.log('Super post:', res));
  }

  // ---------------- REST ----------------

  // (Intermediate 4/5) Function with variable arguments
  sumAll(...nums: number[]) {
    return nums.reduce((sum, n) => sum + n, 0);
  }

  // (Advanced 5/5) Destructuring with rest inside object
  separateUser() {
    const user = { id: 1, name: 'Alice', role: 'Admin', active: true };
    const { id, ...rest } = user; // rest collects remaining keys
    console.log('User ID:', id);
    console.log('Other info:', rest);
  }

  // ---------------- REST ----------------

  // (Intermediate 4/5) Take first post and collect the rest
  getFirstAndRestPosts() {
    this.POSTS.pipe(
      map((posts) => {
        const [first, ...rest] = posts; // rest operator
        return { first, rest };
      })
    ).subscribe((res) => console.log('First + rest posts:', res));
  }

  // (Advanced 5/5) Function with variable number of authors
  getPostsByMultipleAuthors(...authors: string[]) {
    this.POSTS.pipe(
      map((posts) => posts.filter((p) => authors.includes(p.author ?? '')))
    ).subscribe((res) => console.log(`Posts by [${authors.join(', ')}]:`, res));
  }



  ngOnInit(): void {

    //RxJs
    this.getPostsByAuthor('Alice');
    this.getActivePostsWithManyComments();
    this.getPopularComments(3);
    this.getMostLikedComment();
    this.getTopComments(3);
    this.rankPostsByTotalLikes();


    // Destructuring
    this.showUserInfo();
    this.getTopBook();

    this.getFirstCommentWithAuthor();
    this.getMostLikedCommentDestructured();

    // Spread
    this.mergeArrays();
    this.cloneAndModifyObject();

    this.getAllTitlesWithExtra();
    this.getSuperPost();

    // Rest
    console.log('Sum:', this.sumAll(1, 2, 3, 4, 5));
    this.separateUser();

    this.getFirstAndRestPosts();
    this.getPostsByMultipleAuthors('Alice', 'Bob', 'Eve');
  }
}
