import {
  getNotificationTimestamp,
  getNotificationType,
} from "./notification";

const TYPE_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function getTimestampValue(notification) {
  const value = new Date(getNotificationTimestamp(notification)).getTime();
  return Number.isNaN(value) ? 0 : value;
}

export function compareNotificationPriority(left, right) {
  const typeDifference =
    (TYPE_WEIGHTS[getNotificationType(left)] ?? 0) -
    (TYPE_WEIGHTS[getNotificationType(right)] ?? 0);

  if (typeDifference !== 0) {
    return typeDifference;
  }

  return getTimestampValue(left) - getTimestampValue(right);
}

function bubbleUp(heap, index) {
  let currentIndex = index;

  while (currentIndex > 0) {
    const parentIndex = Math.floor((currentIndex - 1) / 2);

    if (compareNotificationPriority(heap[currentIndex], heap[parentIndex]) >= 0) {
      break;
    }

    [heap[currentIndex], heap[parentIndex]] = [
      heap[parentIndex],
      heap[currentIndex],
    ];
    currentIndex = parentIndex;
  }
}

function bubbleDown(heap, index) {
  let currentIndex = index;

  while (currentIndex < heap.length) {
    const leftChildIndex = currentIndex * 2 + 1;
    const rightChildIndex = currentIndex * 2 + 2;
    let smallestIndex = currentIndex;

    if (
      leftChildIndex < heap.length &&
      compareNotificationPriority(heap[leftChildIndex], heap[smallestIndex]) < 0
    ) {
      smallestIndex = leftChildIndex;
    }

    if (
      rightChildIndex < heap.length &&
      compareNotificationPriority(heap[rightChildIndex], heap[smallestIndex]) < 0
    ) {
      smallestIndex = rightChildIndex;
    }

    if (smallestIndex === currentIndex) {
      break;
    }

    [heap[currentIndex], heap[smallestIndex]] = [
      heap[smallestIndex],
      heap[currentIndex],
    ];
    currentIndex = smallestIndex;
  }
}

function pushToHeap(heap, notification) {
  heap.push(notification);
  bubbleUp(heap, heap.length - 1);
}

function removeLowestPriority(heap) {
  if (heap.length <= 1) {
    return heap.pop();
  }

  const lowestPriority = heap[0];
  heap[0] = heap.pop();
  bubbleDown(heap, 0);
  return lowestPriority;
}

export function getTopPriorityNotifications(notifications, limit = 10) {
  const heap = [];

  notifications.forEach((notification) => {
    pushToHeap(heap, notification);

    if (heap.length > limit) {
      removeLowestPriority(heap);
    }
  });

  return heap.sort((left, right) => compareNotificationPriority(right, left));
}
