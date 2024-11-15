import { NodeSDK } from "@opentelemetry/sdk-node";
import {
  BatchLogRecordProcessor,
  ConsoleLogRecordExporter,
  LoggerProvider,
  SimpleLogRecordProcessor,
} from "@opentelemetry/sdk-logs";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { ZipkinExporter } from "@opentelemetry/exporter-zipkin";
import { Resource } from "@opentelemetry/resources";
import { ATTR_SERVICE_NAME } from "@opentelemetry/semantic-conventions";
import { SimpleSpanProcessor } from "@opentelemetry/sdk-trace-node";
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http";
import { logs } from "@opentelemetry/api-logs";
import { HttpInstrumentation } from "@opentelemetry/instrumentation-http";
import { CollectorTraceExporter } from "@opentelemetry/exporter-collector";
// import { DiagConsoleLogger, DiagLogLevel, diag } from "@opentelemetry/api";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";

// diag.setLogger(new DiagConsoleLogger(), DiagLogLevel.DEBUG);

const sdk = new NodeSDK({
  resource: new Resource({
    [ATTR_SERVICE_NAME]: "publish-web-next-app",
  }),
  spanProcessors: [
    // new SimpleSpanProcessor(
    //   new ZipkinExporter({
    //     serviceName: "publish-web-app",
    //     // url: "http://zipkin:9411/api/v2/spans",
    //     url: "http://zipkin:9411",
    //   })
    // ),
    new SimpleSpanProcessor(
      new OTLPTraceExporter({
        url: "http://otel-collector:4318/v1/traces", // URL of the OpenTelemetry Collector (make sure it's running)
        headers: {}, // Optional headers, e.g., authentication
      })
    ),
  ],
  instrumentations: [
    new HttpInstrumentation(),
    getNodeAutoInstrumentations({
      // disable fs instrumentation to reduce noise
      "@opentelemetry/instrumentation-fs": {
        enabled: false,
      },
    }),
  ],
});

sdk.start();
console.log("Telemetry started");

// // https://www.npmjs.com/package/@opentelemetry/exporter-logs-otlp-http
// const logExporter = new OTLPLogExporter({
//   url: "<opentelemetry-collector-url>", // url is optional and can be omitted - default is http://localhost:4318/v1/logs
//   concurrencyLimit: 1, // an optional limit on pending requests
// });

// const loggerProvider = new LoggerProvider();
// loggerProvider.addLogRecordProcessor(
//   // new SimpleLogRecordProcessor(new ConsoleLogRecordExporter())
//   new BatchLogRecordProcessor(logExporter)
// );

// logs.setGlobalLoggerProvider(loggerProvider);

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
