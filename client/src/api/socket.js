/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import socketIOClient from 'socket.io-client';
import sailsIOClient from 'sails.io.js';

import Config from '../constants/Config';
import http from './http';
import * as mockData from './mock-data';

const USE_MOCK_DATA = import.meta.env.DEV;

const io = sailsIOClient(socketIOClient);

io.sails.path = `${Config.BASE_PATH}/socket.io`;
io.sails.autoConnect = false;
io.sails.reconnection = true;
io.sails.useCORSRouteToGetCookie = false;
io.sails.environment = import.meta.env.MODE;

const { socket } = io;

socket.connect = socket._connect; // eslint-disable-line no-underscore-dangle

const getMockResponse = (method, url) => {
  if (!USE_MOCK_DATA) {
    return null;
  }

  if (url === '/bootstrap') {
    return mockData.getBootstrap();
  }

  if (url === '/users/current') {
    return mockData.getCurrentUser();
  }

  if (url === '/config') {
    return mockData.getConfig();
  }

  if (url === '/users') {
    return mockData.getUsers();
  }

  if (url === '/webhooks') {
    return mockData.getWebhooks();
  }

  if (url === '/projects') {
    return mockData.getProjects();
  }

  if (url === '/notifications') {
    return mockData.getNotifications();
  }

  if (url.startsWith('/boards/') && url.includes('?subscribe')) {
    const boardData = mockData.getBoardByCurrentPath();
    return {
      item: boardData.board,
      included: {
        projects: boardData.projects,
        boardMemberships: boardData.boardMemberships,
        labels: boardData.labels,
        lists: boardData.lists,
        cards: boardData.cards,
        users: boardData.users,
        cardMemberships: boardData.cardMemberships,
        cardLabels: boardData.cardLabels,
        taskLists: boardData.taskLists,
        tasks: boardData.tasks,
        attachments: boardData.attachments,
        customFieldGroups: boardData.customFieldGroups,
        customFields: boardData.customFields,
        customFieldValues: boardData.customFieldValues,
      },
    };
  }

  if (url.startsWith('/cards/') && !url.includes('/')) {
    const boardData = mockData.getBoardByCurrentPath();
    const cardId = url.split('/')[2];
    const card = boardData.cards.find((c) => c.id === cardId) || boardData.cards[0];
    return {
      item: card,
      included: {
        users: boardData.users,
        cardMemberships: boardData.cardMemberships,
        cardLabels: boardData.cardLabels,
        taskLists: boardData.taskLists,
        tasks: boardData.tasks,
        attachments: boardData.attachments,
        customFieldGroups: boardData.customFieldGroups,
        customFields: boardData.customFields,
        customFieldValues: boardData.customFieldValues,
      },
    };
  }

  if (url.startsWith('/boards/')) {
    const boardData = mockData.getBoardByCurrentPath();
    return {
      item: boardData.board,
      included: {
        projects: boardData.projects,
        boardMemberships: boardData.boardMemberships,
        labels: boardData.labels,
        lists: boardData.lists,
        cards: boardData.cards,
        users: boardData.users,
        cardMemberships: boardData.cardMemberships,
        cardLabels: boardData.cardLabels,
        taskLists: boardData.taskLists,
        tasks: boardData.tasks,
        attachments: boardData.attachments,
        customFieldGroups: boardData.customFieldGroups,
        customFields: boardData.customFields,
        customFieldValues: boardData.customFieldValues,
      },
    };
  }

  if (url.startsWith('/cards/')) {
    const boardData = mockData.getBoardByCurrentPath();
    return {
      item: boardData.cards[0],
      included: {
        users: boardData.users,
        cardMemberships: boardData.cardMemberships,
        cardLabels: boardData.cardLabels,
        taskLists: boardData.taskLists,
        tasks: boardData.tasks,
        attachments: boardData.attachments,
        customFieldGroups: boardData.customFieldGroups,
        customFields: boardData.customFields,
        customFieldValues: boardData.customFieldValues,
      },
    };
  }

  if (url.startsWith('/lists/') && url.includes('/cards')) {
    const boardData = mockData.getBoardByCurrentPath();
    const listId = url.split('/')[2];
    return {
      items: boardData.cards.filter((c) => c.listId === listId),
      included: {
        attachments: boardData.attachments,
      },
    };
  }

  if (url.startsWith('/lists/')) {
    const boardData = mockData.getBoardByCurrentPath();
    const listId = url.split('/')[2];
    const list = boardData.lists.find((l) => l.id === listId) || boardData.lists[0];
    return {
      items: boardData.cards.filter((c) => c.listId === listId),
      included: {
        attachments: boardData.attachments,
      },
    };
  }

  if (url.startsWith('/access-tokens') && method === 'POST') {
    return {
      item: {
        id: 'mock_token_1',
        token: 'mock_token_value',
        createdAt: new Date().toISOString(),
      },
    };
  }

  return null;
};

['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].forEach((method) => {
  const originalMethod = socket[method.toLowerCase()];

  socket[method.toLowerCase()] = (url, data, headers) => {
    const mockResponse = getMockResponse(method, url);

    if (mockResponse) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockResponse);
        }, 100);
      });
    }

    return originalMethod.call(socket, url, data, headers);
  };
});

export default socket;
