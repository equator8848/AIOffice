import { Position, Size, OfficeElement } from '../types';

// 碰撞缓冲区（像素）
const COLLISION_PADDING = 2;

/**
 * 检查两个矩形是否碰撞（AABB算法）
 */
export const checkAABBCollision = (
  pos1: Position,
  size1: Size,
  pos2: Position,
  size2: Size,
  padding: number = COLLISION_PADDING
): boolean => {
  return (
    pos1.x < pos2.x + size2.width + padding &&
    pos1.x + size1.width + padding > pos2.x &&
    pos1.y < pos2.y + size2.height + padding &&
    pos1.y + size1.height + padding > pos2.y
  );
};

/**
 * 检查指定位置是否与任何元素碰撞
 */
export const checkCollisionWithElements = (
  position: Position,
  size: Size,
  allElements: OfficeElement[],
  excludeId: string
): boolean => {
  return allElements.some(element => {
    // 排除自己
    if (element.id === excludeId) return false;

    // 检查碰撞
    return checkAABBCollision(position, size, element.position, element.size);
  });
};

/**
 * 随机打乱方向数组
 */
export const shuffleDirections = (directions: Array<{ x: number; y: number }>): Array<{ x: number; y: number }> => {
  const shuffled = [...directions];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

/**
 * 查找一个不会碰撞的移动方向
 */
export const findNonCollidingDirection = (
  currentPos: Position,
  currentSize: Size,
  directions: Array<{ x: number; y: number }>,
  distance: number,
  allElements: OfficeElement[],
  excludeId: string,
  canvasWidth: number,
  canvasHeight: number,
  gridSize: number,
  snapToGrid: (value: number, gridSize: number) => number
): { position: Position; found: boolean } => {
  // 随机打乱方向
  const shuffledDirections = shuffleDirections(directions);

  // 尝试每个方向
  for (const direction of shuffledDirections) {
    const newX = currentPos.x + direction.x * distance;
    const newY = currentPos.y + direction.y * distance;

    // 检查画布边界
    const maxX = canvasWidth - currentSize.width;
    const maxY = canvasHeight - currentSize.height;

    const clampedX = Math.max(0, Math.min(newX, maxX));
    const clampedY = Math.max(0, Math.min(newY, maxY));

    // 对齐到网格
    const snappedX = snapToGrid(clampedX, gridSize);
    const snappedY = snapToGrid(clampedY, gridSize);
    const testPosition = { x: snappedX, y: snappedY };

    // 检查碰撞
    const hasCollision = checkCollisionWithElements(
      testPosition,
      currentSize,
      allElements,
      excludeId
    );

    // 如果没有碰撞，返回这个位置
    if (!hasCollision) {
      return { position: testPosition, found: true };
    }
  }

  // 所有方向都被阻挡，返回当前位置
  return { position: currentPos, found: false };
};
