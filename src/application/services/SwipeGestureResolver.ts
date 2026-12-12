interface SwipeGestureInput {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  startTime: number;
  endTime: number;
}

interface SwipeGestureResult {
  direction: 'left' | 'right' | 'none';
  distance: number;
  velocity: number;
}

export class SwipeGestureResolver {
  private readonly SWIPE_THRESHOLD = 50;
  private readonly VELOCITY_THRESHOLD = 0.3;

  resolve(input: SwipeGestureInput): SwipeGestureResult {
    const deltaX = input.endX - input.startX;
    const deltaY = input.endY - input.startY;
    const deltaTime = input.endTime - input.startTime;

    const distance = Math.abs(deltaX);
    const velocity = deltaTime > 0 ? distance / deltaTime : 0;

    if (Math.abs(deltaY) > Math.abs(deltaX)) {
      return { direction: 'none', distance: 0, velocity: 0 };
    }

    if (distance < this.SWIPE_THRESHOLD && velocity < this.VELOCITY_THRESHOLD) {
      return { direction: 'none', distance: 0, velocity: 0 };
    }

    const direction = deltaX > 0 ? 'right' : 'left';
    return { direction, distance, velocity };
  }
}
