import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {

  data: [
  {
    id: 1,
    title: 'RxJS Basics',
    active: true,
    author: {
      id: 10,
      name: 'Alice',
      avatarUrl: 'https://fastly.picsum.photos/id/16/2500/1667.jpg?hmac=uAkZwYc5phCRNFTrV_prJ_0rP0EdwJaZ4ctje2bY7aE'
    },
    createdAt: '2025-08-15T10:20:00Z',
    updatedAt: '2025-08-16T14:05:00Z',
    comments: [
      {
        id: 101,
        postId: 1,
        user: { id: 21, name: 'John Doe' },
        text: 'Great explanation!',
        likes: 3,
        createdAt: '2025-08-15T11:00:00Z'
      },
      {
        id: 102,
        postId: 1,
        user: { id: 22, name: 'Jane Smith' },
        text: 'Could use more examples',
        likes: 0,
        createdAt: '2025-08-15T11:05:00Z'
      }
    ]
  },
  {
    id: 2,
    title: 'Understanding Observables',
    active: true,
    author: {
      id: 11,
      name: 'Bob',
      avatarUrl: 'https://fastly.picsum.photos/id/29/4000/2670.jpg?hmac=rCbRAl24FzrSzwlR5tL-Aqzyu5tX_PA95VJtnUXegGU'
    },
    createdAt: '2025-08-12T09:45:00Z',
    updatedAt: '2025-08-15T08:10:00Z',
    comments: [
      {
        id: 201,
        postId: 2,
        user: { id: 23, name: 'Charlie' },
        text: 'Crystal clear!',
        likes: 6,
        createdAt: '2025-08-12T10:00:00Z'
      }
    ]
  },
  {
    id: 3,
    title: 'Subjects and Multicasting',
    active: false,
    author: {
      id: 12,
      name: 'Charlie',
      avatarUrl: 'https://fastly.picsum.photos/id/64/4928/3264.jpg?hmac=4VSt5x-43vV6GAKUmKzbmqaDJcIjQCN1vtSGNoF-ssw'
    },
    createdAt: '2025-08-10T14:30:00Z',
    updatedAt: '2025-08-11T09:00:00Z',
    comments: [
      { id: 301, postId: 3, user: { id: 24, name: 'Emily' }, text: 'Subjects always confuse me 😅', likes: 5, createdAt: '2025-08-10T15:00:00Z' },
      { id: 302, postId: 3, user: { id: 25, name: 'Liam' }, text: 'Thanks for breaking it down!', likes: 7, createdAt: '2025-08-10T15:30:00Z' }
    ]
  },
  {
    id: 4,
    title: 'RxJS Operators Deep Dive',
    active: true,
    author: {
      id: 13,
      name: 'Dana',
      avatarUrl: 'https://fastly.picsum.photos/id/1025/4951/3301.jpg?hmac=_nIpaorLmEx7ATrQBlFzzKZ9x9u7QHqJ3JdV5LZmTYY'
    },
    createdAt: '2025-08-08T13:10:00Z',
    updatedAt: '2025-08-09T17:20:00Z',
    comments: [
      { id: 401, postId: 4, user: { id: 26, name: 'Sophia' }, text: 'map vs switchMap finally makes sense!', likes: 9, createdAt: '2025-08-08T13:30:00Z' }
    ]
  },
  {
    id: 5,
    title: 'Error Handling in RxJS',
    active: true,
    author: {
      id: 14,
      name: 'Eve',
      avatarUrl: 'https://fastly.picsum.photos/id/1005/5760/3840.jpg?hmac=Q7kFSd-49Q01CwDsD_kmI8QdpCEmQnOxD0qVW7L6F9E'
    },
    createdAt: '2025-08-07T16:40:00Z',
    updatedAt: '2025-08-08T08:10:00Z',
    comments: [
      { id: 501, postId: 5, user: { id: 27, name: 'Olivia' }, text: 'catchError is powerful!', likes: 7, createdAt: '2025-08-07T17:00:00Z' }
    ]
  },
  {
    id: 6,
    title: 'RxJS in Angular',
    active: false,
    author: {
      id: 15,
      name: 'Frank',
      avatarUrl: 'https://fastly.picsum.photos/id/1001/5616/3744.jpg?hmac=sS18jUWyP-0XYtxNP2c2EjVxR_LZC2EESUfsXMGqV1Q'
    },
    createdAt: '2025-08-06T12:00:00Z',
    updatedAt: '2025-08-06T18:20:00Z',
    comments: [
      { id: 601, postId: 6, user: { id: 28, name: 'Noah' }, text: 'Async pipe is a lifesaver!', likes: 8, createdAt: '2025-08-06T12:20:00Z' }
    ]
  },
  {
    id: 7,
    title: 'State Management with RxJS',
    active: true,
    author: {
      id: 16,
      name: 'Grace',
      avatarUrl: 'https://fastly.picsum.photos/id/237/3500/2097.jpg?hmac=5M_12b3EuZ9a6K8VClzH0kUmZcbqZ6V0r8U8zP3LzCk'
    },
    createdAt: '2025-08-05T09:15:00Z',
    updatedAt: '2025-08-05T14:25:00Z',
    comments: [
      { id: 701, postId: 7, user: { id: 29, name: 'Mason' }, text: 'Very helpful for NgRx!', likes: 4, createdAt: '2025-08-05T09:30:00Z' }
    ]
  },
  {
    id: 8,
    title: 'Hot vs Cold Observables',
    active: true,
    author: {
      id: 17,
      name: 'Henry',
      avatarUrl: 'https://fastly.picsum.photos/id/1027/2848/4272.jpg?hmac=2HXM6SevhbVFi-6QvF_yqSUlMtvDrFkMz_ZGrMZ4R8Q'
    },
    createdAt: '2025-08-04T15:50:00Z',
    updatedAt: '2025-08-04T16:40:00Z',
    comments: [
      { id: 801, postId: 8, user: { id: 30, name: 'Lucas' }, text: 'Great breakdown!', likes: 3, createdAt: '2025-08-04T16:00:00Z' }
    ]
  },
  {
    id: 9,
    title: 'Schedulers in RxJS',
    active: false,
    author: {
      id: 18,
      name: 'Ivy',
      avatarUrl: 'https://fastly.picsum.photos/id/1003/1181/1772.jpg?hmac=wMl3fC4fT5jcIouogCUoW5yGhrMgmomHbYDKA3N1I0U'
    },
    createdAt: '2025-08-03T07:20:00Z',
    updatedAt: '2025-08-03T10:00:00Z',
    comments: [
      { id: 901, postId: 9, user: { id: 31, name: 'Ella' }, text: 'Schedulers are tricky but useful.', likes: 5, createdAt: '2025-08-03T07:45:00Z' }
    ]
  },
  {
    id: 10,
    title: 'Marble Diagrams Explained',
    active: true,
    author: {
      id: 19,
      name: 'Jack',
      avatarUrl: 'https://fastly.picsum.photos/id/1011/5472/3648.jpg?hmac=b3ZKdyXRgF3ZIrEvudDYQ9_1zVqpMdGIny7F13N3K0o'
    },
    createdAt: '2025-08-02T18:30:00Z',
    updatedAt: '2025-08-03T09:00:00Z',
    comments: [
      { id: 1001, postId: 10, user: { id: 32, name: 'Amelia' }, text: 'Loved the visuals!', likes: 7, createdAt: '2025-08-02T18:45:00Z' }
    ]
  },
  {
    id: 11,
    title: 'Custom Operators in RxJS',
    active: true,
    author: {
      id: 20,
      name: 'Karen',
      avatarUrl: 'https://fastly.picsum.photos/id/1012/3973/2639.jpg?hmac=InapOdtxe6oY4nLk1vIazOxj9p1uFyha8b6f1h6mN9E'
    },
    createdAt: '2025-08-01T20:00:00Z',
    updatedAt: '2025-08-02T11:10:00Z',
    comments: [
      { id: 1101, postId: 11, user: { id: 33, name: 'James' }, text: 'Creating custom operators is powerful!', likes: 9, createdAt: '2025-08-01T20:20:00Z' }
    ]
  },
  {
    id: 12,
    title: 'Testing RxJS Code',
    active: false,
    author: {
      id: 21,
      name: 'Leo',
      avatarUrl: 'https://fastly.picsum.photos/id/1015/6000/4000.jpg?hmac=6Yl6BYU9F8H4zvK9qoqrG0P0jAtfQ4VQ2Jg6KkQkkog'
    },
    createdAt: '2025-07-31T11:45:00Z',
    updatedAt: '2025-08-01T07:50:00Z',
    comments: [
      { id: 1201, postId: 12, user: { id: 34, name: 'Isabella' }, text: 'Tests make debugging so much easier.', likes: 6, createdAt: '2025-07-31T12:00:00Z' }
    ]
  }
],
meta: {
  page: 1,
  perPage: 10,
  total: 25
}
}
