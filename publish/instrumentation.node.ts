import { NodeSDK } from "@opentelemetry/sdk-node";
import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { ZipkinExporter } from "@opentelemetry/exporter-zipkin";
import {
  NodeTracerProvider,
  SimpleSpanProcessor,
} from "@opentelemetry/sdk-trace-node";

// const telemetry = new NodeSDK({
//   traceExporter: new ZipkinExporter({
//     serviceName: "publish-web-app",
//   }),
//   instrumentations: [getNodeAutoInstrumentations()],
// });

// telemetry.start();
const provider = new NodeTracerProvider();

provider.register();

provider.addSpanProcessor(
  new SimpleSpanProcessor(
    new ZipkinExporter({
      serviceName: "publish-web-app",
      url: "http://otel-collector:4317/v1/traces",
    })
  )
);

// const telemetry = new NodeSDK({
//   traceExporter: new ZipkinExporter({
//     serviceName: "publish-web-app",
//   }),
//   instrumentations: [getNodeAutoInstrumentations()],
// });

// telemetry.start();
