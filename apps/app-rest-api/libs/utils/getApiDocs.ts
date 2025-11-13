"server only";

import SwaggerDoc from "@trnwa/rest-api/libs/SwaggerDoc.json";
import { createSwaggerSpec } from "next-swagger-doc";

export const getApiDocs = () => {
	// `createSwaggerSpec` adds a function to `paths.openapi`
	// which causes page crash in development
	const docs = createSwaggerSpec(SwaggerDoc);

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	delete (docs as any).paths.openapi;

	return docs;
};
