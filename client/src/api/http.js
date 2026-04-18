/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import Config from '../constants/Config';
import * as mockData from './mock-data';

const USE_MOCK_DATA = import.meta.env.DEV;

const http = {};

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

  if (url.startsWith('/projects/') && url.includes('/boards/')) {
    return mockData.getBoardByCurrentPath();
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

['GET', 'POST', 'DELETE'].forEach((method) => {
  http[method.toLowerCase()] = (url, data, headers) => {
    const mockResponse = getMockResponse(method, url);

    if (mockResponse) {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve(mockResponse);
        }, 100);
      });
    }

    const formData =
      data &&
      Object.keys(data).reduce((result, key) => {
        result.append(key, data[key]);

        return result;
      }, new FormData());

    return fetch(`${Config.BASE_PATH}/api${url}`, {
      method,
      headers,
      body: formData,
      credentials: 'include',
    })
      .then((response) =>
        response.json().then((body) => ({
          body,
          isError: response.status !== 200,
        })),
      )
      .then(({ body, isError }) => {
        if (isError) {
          throw body;
        }

        return body;
      });
  };
});

export default http;
