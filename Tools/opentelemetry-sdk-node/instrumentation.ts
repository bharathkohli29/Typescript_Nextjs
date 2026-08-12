export class NextJSTelemetrySDK {
  public static initInstrumentation(): string {
    return `opentelemetry_nextjs_initialized_${Date.now()}`;
  }
}
