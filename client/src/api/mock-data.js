/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import { UserRoles, BoardMembershipRoles } from '../constants/Enums';

const generateId = (prefix) => `${prefix}_${Date.now()}`;

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 7);

export const mockUsers = [
  {
    id: 'user_1',
    name: '张三',
    email: 'zhangsan@example.com',
    username: 'zhangsan',
    role: UserRoles.ADMIN,
    language: 'zh-CN',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'user_2',
    name: '李四',
    email: 'lisi@example.com',
    username: 'lisi',
    role: UserRoles.USER,
    language: 'zh-CN',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'user_3',
    name: '王五',
    email: 'wangwu@example.com',
    username: 'wangwu',
    role: UserRoles.USER,
    language: 'zh-CN',
    createdAt: yesterday.toISOString(),
  },
];

export const mockProjects = [
  {
    id: 'project_1',
    name: '示例项目',
    slug: 'demo-project',
    createdAt: yesterday.toISOString(),
  },
];

export const mockBoards = [
  {
    id: 'board_1',
    projectId: 'project_1',
    name: '看板示例',
    createdAt: yesterday.toISOString(),
    background: null,
    backgroundImageId: null,
    color: '#ffcc80',
    alwaysDisplayCardCreator: true,
    displayCardAges: true,
  },
];

export const mockBoardMemberships = [
  {
    id: 'membership_1',
    userId: 'user_1',
    boardId: 'board_1',
    role: BoardMembershipRoles.EDITOR,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'membership_2',
    userId: 'user_2',
    boardId: 'board_1',
    role: BoardMembershipRoles.EDITOR,
    createdAt: yesterday.toISOString(),
  },
];

export const mockLabels = [
  {
    id: 'label_1',
    boardId: 'board_1',
    name: '紧急',
    color: '#f44336',
    position: 65536,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'label_2',
    boardId: 'board_1',
    name: '重要',
    color: '#ff9800',
    position: 131072,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'label_3',
    boardId: 'board_1',
    name: '待审核',
    color: '#9c27b0',
    position: 196608,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'label_4',
    boardId: 'board_1',
    name: '已完成',
    color: '#4caf50',
    position: 262144,
    createdAt: yesterday.toISOString(),
  },
];

export const mockLists = [
  {
    id: 'list_1',
    boardId: 'board_1',
    name: '待办',
    position: 65536,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'list_2',
    boardId: 'board_1',
    name: '进行中',
    position: 131072,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'list_3',
    boardId: 'board_1',
    name: '已完成',
    position: 196608,
    createdAt: yesterday.toISOString(),
  },
];

export const mockCards = [
  {
    id: 'card_1',
    listId: 'list_1',
    name: '设计新的用户界面',
    description: '# UI 设计任务\n\n需要完成以下工作：\n- 重新设计登录页面\n- 优化用户体验流程\n- 添加响应式布局支持\n- 确保所有浏览器兼容',
    position: 65536,
    dueDate: tomorrow.toISOString(),
    isDueCompleted: false,
    stopwatch: null,
    createdAt: yesterday.toISOString(),
    coverAttachmentId: null,
    isClosed: false,
    commentsTotal: 3,
    creatorUserId: 'user_1',
  },
  {
    id: 'card_2',
    listId: 'list_1',
    name: '修复登录功能的 bug',
    description: '',
    position: 131072,
    dueDate: yesterday.toISOString(),
    isDueCompleted: false,
    stopwatch: {
      startedAt: yesterday.toISOString(),
      total: 3600000,
    },
    createdAt: yesterday.toISOString(),
    coverAttachmentId: null,
    isClosed: false,
    commentsTotal: 1,
    creatorUserId: 'user_2',
  },
  {
    id: 'card_3',
    listId: 'list_2',
    name: '编写单元测试',
    description: '需要为所有核心功能编写单元测试。\n\n重点关注：\n1. 认证模块\n2. 看板功能\n3. 卡片操作',
    position: 65536,
    dueDate: nextWeek.toISOString(),
    isDueCompleted: false,
    stopwatch: null,
    createdAt: yesterday.toISOString(),
    coverAttachmentId: null,
    isClosed: false,
    commentsTotal: 0,
    creatorUserId: 'user_1',
  },
  {
    id: 'card_4',
    listId: 'list_2',
    name: '简单任务',
    description: '',
    position: 131072,
    dueDate: null,
    isDueCompleted: false,
    stopwatch: null,
    createdAt: yesterday.toISOString(),
    coverAttachmentId: null,
    isClosed: false,
    commentsTotal: 0,
    creatorUserId: 'user_1',
  },
  {
    id: 'card_5',
    listId: 'list_3',
    name: '已完成的旧任务',
    description: '这个任务已经完成了。\n\n包含：\n- 代码审查\n- 文档更新\n- 测试验证',
    position: 65536,
    dueDate: yesterday.toISOString(),
    isDueCompleted: true,
    stopwatch: null,
    createdAt: yesterday.toISOString(),
    coverAttachmentId: null,
    isClosed: false,
    commentsTotal: 2,
    creatorUserId: 'user_2',
  },
];

export const mockCardMemberships = [
  {
    id: 'cm_1',
    cardId: 'card_1',
    userId: 'user_1',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cm_2',
    cardId: 'card_1',
    userId: 'user_2',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cm_3',
    cardId: 'card_2',
    userId: 'user_2',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cm_4',
    cardId: 'card_3',
    userId: 'user_1',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cm_5',
    cardId: 'card_3',
    userId: 'user_3',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cm_6',
    cardId: 'card_5',
    userId: 'user_1',
    createdAt: yesterday.toISOString(),
  },
];

export const mockCardLabels = [
  {
    id: 'cl_1',
    cardId: 'card_1',
    labelId: 'label_1',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cl_2',
    cardId: 'card_1',
    labelId: 'label_2',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cl_3',
    cardId: 'card_2',
    labelId: 'label_1',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cl_4',
    cardId: 'card_3',
    labelId: 'label_2',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cl_5',
    cardId: 'card_3',
    labelId: 'label_3',
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'cl_6',
    cardId: 'card_5',
    labelId: 'label_4',
    createdAt: yesterday.toISOString(),
  },
];

export const mockTaskLists = [
  {
    id: 'tl_1',
    cardId: 'card_1',
    name: '设计子任务',
    position: 65536,
    shownOnFront: true,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 'tl_2',
    cardId: 'card_3',
    name: '测试子任务',
    position: 65536,
    shownOnFront: true,
    createdAt: yesterday.toISOString(),
  },
];

export const mockTasks = [
  {
    id: 't_1',
    taskListId: 'tl_1',
    name: '设计登录页面',
    position: 65536,
    isCompleted: true,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 't_2',
    taskListId: 'tl_1',
    name: '优化用户体验',
    position: 131072,
    isCompleted: true,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 't_3',
    taskListId: 'tl_1',
    name: '添加响应式布局',
    position: 196608,
    isCompleted: false,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 't_4',
    taskListId: 'tl_2',
    name: '测试认证模块',
    position: 65536,
    isCompleted: true,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 't_5',
    taskListId: 'tl_2',
    name: '测试看板功能',
    position: 131072,
    isCompleted: false,
    createdAt: yesterday.toISOString(),
  },
  {
    id: 't_6',
    taskListId: 'tl_2',
    name: '测试卡片操作',
    position: 196608,
    isCompleted: false,
    createdAt: yesterday.toISOString(),
  },
];

export const mockNotifications = [
  {
    id: 'notif_1',
    userId: 'user_1',
    cardId: 'card_1',
    isRead: false,
    createdAt: today.toISOString(),
  },
];

export const getBootstrap = () => ({
  item: {
    version: '1.0.0',
    oidc: null,
    activeUsersLimit: 100,
  },
});

export const getProjects = () => ({
  items: mockProjects,
  included: {
    projectManagers: [],
    backgroundImages: [],
    baseCustomFieldGroups: [],
    boards: mockBoards,
    users: mockUsers,
    boardMemberships: mockBoardMemberships,
    customFields: [],
    notificationServices: [],
  },
});

export const getCurrentUser = () => ({
  item: mockUsers[0],
  included: {
    notificationServices: [],
  },
});

export const getConfig = () => ({
  item: {
    oidc: null,
  },
});

export const getUsers = () => ({
  items: mockUsers,
});

export const getWebhooks = () => ({
  items: [],
});

export const getBoardByCurrentPath = () => ({
  board: mockBoards[0],
  labels: mockLabels,
  lists: mockLists,
  cards: mockCards,
  cardMemberships: mockCardMemberships,
  cardLabels: mockCardLabels,
  taskLists: mockTaskLists,
  tasks: mockTasks,
  attachments: [],
  customFieldGroups: [],
  customFieldValues: [],
  users: mockUsers,
  projects: mockProjects,
  boardMemberships: mockBoardMemberships,
  customFields: [],
});

export const getNotifications = () => ({
  items: mockNotifications,
  included: {
    users: mockUsers,
  },
});
