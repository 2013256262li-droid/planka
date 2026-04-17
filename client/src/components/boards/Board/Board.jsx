/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import React, { useCallback, useState } from 'react';
import { useSelector } from 'react-redux';

import selectors from '../../../selectors';
import ModalTypes from '../../../constants/ModalTypes';
import { BoardContexts, BoardViews } from '../../../constants/Enums';
import { CardViewModeContext, CardViewModes } from '../../../contexts';
import KanbanContent from './KanbanContent';
import FiniteContent from './FiniteContent';
import EndlessContent from './EndlessContent';
import ShortcutsProvider from './ShortcutsProvider';
import CardModal from '../../cards/CardModal';
import BoardActivitiesModal from '../../activities/BoardActivitiesModal';

const CARD_VIEW_MODE_KEY = 'planka-card-view-mode';

const getInitialViewMode = () => {
  try {
    const saved = localStorage.getItem(CARD_VIEW_MODE_KEY);
    if (saved && Object.values(CardViewModes).includes(saved)) {
      return saved;
    }
  } catch (e) {
    // Ignore localStorage errors
  }
  return CardViewModes.COMFORTABLE;
};

const Board = React.memo(() => {
  const board = useSelector(selectors.selectCurrentBoard);
  const modal = useSelector(selectors.selectCurrentModal);
  const isCardModalOpened = useSelector((state) => !!selectors.selectPath(state).cardId);

  const [cardViewMode, setCardViewMode] = useState(getInitialViewMode);

  const toggleMode = useCallback(() => {
    setCardViewMode((prev) => {
      const newMode = prev === CardViewModes.COMFORTABLE
        ? CardViewModes.COMPACT
        : CardViewModes.COMFORTABLE;
      try {
        localStorage.setItem(CARD_VIEW_MODE_KEY, newMode);
      } catch (e) {
        // Ignore localStorage errors
      }
      return newMode;
    });
  }, []);

  const handleSetMode = useCallback((mode) => {
    if (Object.values(CardViewModes).includes(mode)) {
      setCardViewMode(mode);
      try {
        localStorage.setItem(CARD_VIEW_MODE_KEY, mode);
      } catch (e) {
        // Ignore localStorage errors
      }
    }
  }, []);

  let Content;
  if (board.view === BoardViews.KANBAN) {
    Content = KanbanContent;
  } else {
    switch (board.context) {
      case BoardContexts.BOARD:
        Content = FiniteContent;

        break;
      case BoardContexts.ARCHIVE:
      case BoardContexts.TRASH:
        Content = EndlessContent;

        break;
      default:
    }
  }

  let modalNode = null;
  if (isCardModalOpened) {
    modalNode = <CardModal />;
  } else if (modal) {
    switch (modal.type) {
      case ModalTypes.BOARD_ACTIVITIES:
        modalNode = <BoardActivitiesModal />;

        break;
      default:
    }
  }

  const cardViewModeContextValue = {
    mode: cardViewMode,
    toggleMode,
    setMode: handleSetMode,
  };

  return (
    <CardViewModeContext.Provider value={cardViewModeContextValue}>
      <ShortcutsProvider>
        <Content />
      </ShortcutsProvider>
      {modalNode}
    </CardViewModeContext.Provider>
  );
});

export default Board;
