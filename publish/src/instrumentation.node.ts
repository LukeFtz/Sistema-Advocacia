import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { ZipkinExporter } from "@opentelemetry/exporter-zipkin";
import { Resource } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME } from "@opentelemetry/semantic-conventions";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import {
  NodeTracerProvider,
  SimpleSpanProcessor,
} from "@opentelemetry/sdk-trace-node";

// import { DiagConsoleLogger, DiagLogLevel, diag } from "@opentelemetry/api";

// diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.DEBUG);

const sdk = new NodeSDK({
  resource: new Resource({
    [ATTR_SERVICE_NAME]: "publish-web-app",
  }),
  spanProcessors: [
    new SimpleSpanProcessor(
      new ZipkinExporter({
        serviceName: "publish-web-app",
        url: "http://zipkin:9411/api/v2/spans",
      })
    ),
  ],
  instrumentations: [
    getNodeAutoInstrumentations({
      // disable fs instrumentation to reduce noise
      "@opentelemetry/instrumentation-fs": {
        enabled: false,
      },
    }),
  ],
});
sdk.start();

// const telemetry = new NodeSDK({
//   traceExporter: new ZipkinExporter({
//     serviceName: "publish-web-app",
//     url: "http://otel-collector:4317/v1/traces",
//   }),
//   instrumentations: [getNodeAutoInstrumentations()],
// });

// telemetry.start();

// const provider = new NodeTracerProvider();

// provider.addSpanProcessor(
//   new SimpleSpanProcessor(
//     new ZipkinExporter({
//       serviceName: "publish-web-app",
//       url: "http://zipkin:9411/api/v2/spans",
//     })
//   )
// );

// provider.register();

// console.log("OpenTelemetry Tracing initialized.");
