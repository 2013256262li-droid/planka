/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import socketIOClient from 'socket.io-client';
import sailsIOClient from 'sails.io.js';

import Config from '../constants/Config';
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

const getMockResponse = (method, url, data) => {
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

  const cardsMatch = url.match(/^\/cards\/([^/?]+)$/);
  if (cardsMatch) {
    const cardId = cardsMatch[1];
    if (method === 'PATCH') {
      const updatedCard = mockData.updateCard(cardId, data);
      if (updatedCard) {
        return {
          item: updatedCard,
        };
      }
    }
    return mockData.getCard(cardId);
  }

  const boardsSubscribeMatch = url.match(/^\/boards\/([^/?]+)\?subscribe/);
  if (boardsSubscribeMatch) {
    const boardId = boardsSubscribeMatch[1];
    return mockData.getBoardById(boardId);
  }

  const boardsMatch = url.match(/^\/boards\/([^/?]+)$/);
  if (boardsMatch) {
    const boardId = boardsMatch[1];
    return mockData.getBoardById(boardId);
  }

  const listsCardsMatch = url.match(/^\/lists\/([^/?]+)\/cards/);
  if (listsCardsMatch) {
    const listId = listsCardsMatch[1];
    return mockData.getCardsByListId(listId);
  }

  const listsMatch = url.match(/^\/lists\/([^/?]+)/);
  if (listsMatch) {
    const listId = listsMatch[1];
    return mockData.getCardsByListId(listId);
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
    const mockResponse = getMockResponse(method, url, data);

    if (mockResponse) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockResponse);
        }, 50);
      });
    }

    return originalMethod.call(socket, url, data, headers);
  };
});

export default socket;
