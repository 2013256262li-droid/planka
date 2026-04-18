/*!
 * Copyright (c) 2024 PLANKA Software GmbH
 * Licensed under the Fair Use License: https://github.com/plankanban/planka/blob/master/LICENSE.md
 */

import React, { useCallback, useContext, useMemo } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { Icon } from 'semantic-ui-react';

import selectors from '../../../selectors';
import entryActions from '../../../entry-actions';
import { startStopwatch, stopStopwatch } from '../../../utils/stopwatch';
import { isListArchiveOrTrash } from '../../../utils/record-helpers';
import { BoardMembershipRoles, BoardViews } from '../../../constants/Enums';
import { CardViewModeContext, CardViewModes } from '../../../contexts';
import TaskList from './TaskList';
import DueDateChip from '../DueDateChip';
import StopwatchChip from '../StopwatchChip';
import TimeAgo from '../../common/TimeAgo';
import UserAvatar from '../../users/UserAvatar';
import LabelChip from '../../labels/LabelChip';
import CustomFieldValueChip from '../../custom-field-values/CustomFieldValueChip';
import markdownToText from '../../../utils/markdown-to-text';

import styles from './ProjectContent.module.scss';
import enhancedStyles from './ProjectContentEnhanced.module.scss';

const ProjectContent = React.memo(({ cardId }) => {
  const { mode } = useContext(CardViewModeContext);
  const isCompactView = mode === CardViewModes.COMPACT;

  const selectCardById = useMemo(() => selectors.makeSelectCardById(), []);
  const selectListById = useMemo(() => selectors.makeSelectListById(), []);
  const selectUserIdsByCardId = useMemo(() => selectors.makeSelectUserIdsByCardId(), []);
  const selectLabelIdsByCardId = useMemo(() => selectors.makeSelectLabelIdsByCardId(), []);

  const selectShownOnFrontOfCardTaskListIdsByCardId = useMemo(
    () => selectors.makeSelectShownOnFrontOfCardTaskListIdsByCardId(),
    [],
  );

  const selectAttachmentsTotalByCardId = useMemo(
    () => selectors.makeSelectAttachmentsTotalByCardId(),
    [],
  );

  const selectShownOnFrontOfCardCustomFieldValueIdsByCardId = useMemo(
    () => selectors.makeSelectShownOnFrontOfCardCustomFieldValueIdsByCardId(),
    [],
  );

  const selectNotificationsTotalByCardId = useMemo(
    () => selectors.makeSelectNotificationsTotalByCardId(),
    [],
  );

  const selectAttachmentById = useMemo(() => selectors.makeSelectAttachmentById(), []);

  const card = useSelector((state) => selectCardById(state, cardId));
  const list = useSelector((state) => selectListById(state, card.listId));
  const userIds = useSelector((state) => selectUserIdsByCardId(state, cardId));
  const labelIds = useSelector((state) => selectLabelIdsByCardId(state, cardId));

  const taskListIds = useSelector((state) =>
    selectShownOnFrontOfCardTaskListIdsByCardId(state, cardId),
  );

  const attachmentsTotal = useSelector((state) => selectAttachmentsTotalByCardId(state, cardId));

  const customFieldValueIds = useSelector((state) =>
    selectShownOnFrontOfCardCustomFieldValueIdsByCardId(state, cardId),
  );

  const notificationsTotal = useSelector((state) =>
    selectNotificationsTotalByCardId(state, cardId),
  );

  const coverUrl = useSelector((state) => {
    const attachment = selectAttachmentById(state, card.coverAttachmentId);
    return attachment && attachment.data.thumbnailUrls.outside360;
  });

  const descriptionText = useMemo(
    () => card.description && markdownToText(card.description),
    [card.description],
  );

  const { listName, withCreator, withAge } = useSelector((state) => {
    const board = selectors.selectCurrentBoard(state);

    return {
      listName: list.name && (board.view === BoardViews.KANBAN ? null : list.name),
      withCreator: board.alwaysDisplayCardCreator,
      withAge: board.displayCardAges,
    };
  }, shallowEqual);

  const canEditStopwatch = useSelector((state) => {
    if (isListArchiveOrTrash(list)) {
      return false;
    }

    const boardMembership = selectors.selectCurrentUserMembershipForCurrentBoard(state);
    return !!boardMembership && boardMembership.role === BoardMembershipRoles.EDITOR;
  });

  const dispatch = useDispatch();

  const handleToggleStopwatchClick = useCallback(
    (event) => {
      event.stopPropagation();

      dispatch(
        entryActions.updateCard(cardId, {
          stopwatch: card.stopwatch.startedAt
            ? stopStopwatch(card.stopwatch)
            : startStopwatch(card.stopwatch),
        }),
      );
    },
    [cardId, card.stopwatch, dispatch],
  );

  const hasInformation =
    card.description ||
    card.dueDate ||
    card.stopwatch ||
    card.commentsTotal > 0 ||
    withAge ||
    attachmentsTotal > 0 ||
    notificationsTotal > 0 ||
    listName;

  const hasPriorityInfo = card.dueDate || notificationsTotal > 0;

  const usersNode =
    userIds.length > 0 || withCreator ? (
      <span className={classNames(styles.attachments, styles.attachmentsRight)}>
        {withCreator && (
          <>
            <span className={classNames(styles.attachment, styles.attachmentRight)}>
              <UserAvatar withCreatorIndicator id={card.creatorUserId} size="small" />
            </span>
            {userIds.length > 0 && <span className={styles.creatorDivider} />}
          </>
        )}
        {userIds.map((userId) => (
          <span key={userId} className={classNames(styles.attachment, styles.attachmentRight)}>
            <UserAvatar id={userId} size="small" />
          </span>
        ))}
      </span>
    ) : null;

  const labelsNode = labelIds.length > 0 && (
    <span className={classNames(styles.labels, styles.labelsFull)}>
      {labelIds.map((labelId) => (
        <span key={labelId} className={classNames(styles.attachment, styles.attachmentLeft)}>
          <LabelChip id={labelId} size="tiny" />
        </span>
      ))}
    </span>
  );

  const customFieldsNode = customFieldValueIds.length > 0 && (
    <span className={classNames(styles.labels, styles.labelsFull)}>
      {customFieldValueIds.map((customFieldValueId) => (
        <span
          key={customFieldValueId}
          className={classNames(styles.attachment, styles.attachmentLeft)}
        >
          <CustomFieldValueChip id={customFieldValueId} size="tiny" />
        </span>
      ))}
    </span>
  );

  const dueDateNode = card.dueDate && (
    <span className={classNames(styles.attachment, styles.attachmentLeft, enhancedStyles.dueDateAttachment)}>
      <DueDateChip
        value={card.dueDate}
        size="tiny"
        isCompleted={card.isDueCompleted}
        withStatus={!card.isClosed}
        withStatusIcon={!isCompactView}
      />
    </span>
  );

  const descriptionPreviewNode = card.description && !isCompactView && descriptionText && (
    <div className={enhancedStyles.descriptionPreview}>
      {descriptionText.length > 100 ? `${descriptionText.substring(0, 100)}...` : descriptionText}
    </div>
  );

  const quickInfoNode = (
    <span className={styles.attachments}>
      {notificationsTotal > 0 && (
        <span
          className={classNames(styles.attachment, styles.attachmentLeft, styles.notification)}
        >
          <Icon name="bell" />
          {notificationsTotal}
        </span>
      )}
      {card.stopwatch && (
        <span className={classNames(styles.attachment, styles.attachmentLeft)}>
          <StopwatchChip
            value={card.stopwatch}
            as="span"
            size="tiny"
            onClick={canEditStopwatch ? handleToggleStopwatchClick : undefined}
          />
        </span>
      )}
      {listName && (
        <span className={classNames(styles.attachment, styles.attachmentLeft)}>
          <span className={styles.attachmentContent}>
            <Icon name="columns" />
            {listName}
          </span>
        </span>
      )}
      {card.description && (
        <span className={classNames(styles.attachment, styles.attachmentLeft)}>
          <span className={styles.attachmentContent}>
            <Icon name="align left" />
          </span>
        </span>
      )}
      {attachmentsTotal > 0 && (
        <span className={classNames(styles.attachment, styles.attachmentLeft)}>
          <span className={styles.attachmentContent}>
            <Icon name="attach" />
            {attachmentsTotal}
          </span>
        </span>
      )}
      {card.commentsTotal > 0 && (
        <span className={classNames(styles.attachment, styles.attachmentLeft)}>
          <span className={styles.attachmentContent}>
            <Icon name="comment outline" />
            {card.commentsTotal}
          </span>
        </span>
      )}
      {withAge && card.createdAt && (
        <span className={classNames(styles.attachment, styles.attachmentLeft)}>
          <span className={styles.attachmentContent}>
            <Icon name="history" />
            <TimeAgo date={card.createdAt} />
          </span>
        </span>
      )}
    </span>
  );

  return (
    <div className={classNames(
      styles.wrapper,
      isCompactView && enhancedStyles.wrapperCompact,
      hasPriorityInfo && enhancedStyles.wrapperWithPriority,
    )}>
      <div className={enhancedStyles.headerRow}>
        <div className={classNames(styles.name, card.isClosed && styles.nameClosed)}>
          {card.name}
        </div>
        {!isCompactView && usersNode}
      </div>

      {coverUrl && !isCompactView && (
        <div className={styles.coverWrapper}>
          <img src={coverUrl} alt="" className={styles.cover} />
        </div>
      )}

      {labelsNode}
      {customFieldsNode}

      {hasPriorityInfo && (
        <div className={enhancedStyles.priorityRow}>
          {dueDateNode}
          {notificationsTotal > 0 && (
            <span
              className={classNames(
                styles.attachment,
                styles.attachmentLeft,
                styles.notification,
                enhancedStyles.notificationPriority,
              )}
            >
              <Icon name="bell" />
              {notificationsTotal}
            </span>
          )}
        </div>
      )}

      {descriptionPreviewNode}

      {!isCompactView && taskListIds.map((taskListId) => (
        <TaskList key={taskListId} id={taskListId} />
      ))}

      {hasInformation && !isCompactView && quickInfoNode}

      {isCompactView && (
        <div className={enhancedStyles.compactFooter}>
          {hasInformation && (
            <span className={styles.attachments}>
              {card.dueDate && dueDateNode}
              {card.description && (
                <span className={classNames(styles.attachment, styles.attachmentLeft)}>
                  <span className={styles.attachmentContent}>
                    <Icon name="align left" size="small" />
                  </span>
                </span>
              )}
              {taskListIds.length > 0 && (
                <span className={classNames(styles.attachment, styles.attachmentLeft)}>
                  <span className={styles.attachmentContent}>
                    <Icon name="tasks" size="small" />
                  </span>
                </span>
              )}
              {attachmentsTotal > 0 && (
                <span className={classNames(styles.attachment, styles.attachmentLeft)}>
                  <span className={styles.attachmentContent}>
                    <Icon name="attach" size="small" />
                    {attachmentsTotal}
                  </span>
                </span>
              )}
              {card.commentsTotal > 0 && (
                <span className={classNames(styles.attachment, styles.attachmentLeft)}>
                  <span className={styles.attachmentContent}>
                    <Icon name="comment outline" size="small" />
                    {card.commentsTotal}
                  </span>
                </span>
              )}
            </span>
          )}
          {usersNode}
        </div>
      )}
    </div>
  );
});

ProjectContent.propTypes = {
  cardId: PropTypes.string.isRequired,
};

export default ProjectContent;
