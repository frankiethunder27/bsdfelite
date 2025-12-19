import {
  CheckHealthData,
  GenerateContentData,
  GenerateContentError,
  GenerateRequest,
  ListToolsData,
} from "./data-contracts";
import { ContentType, HttpClient, RequestParams } from "./http-client";

export class Brain<SecurityDataType = unknown> extends HttpClient<SecurityDataType> {
  /**
   * @description Check health of application. Returns 200 when OK, 500 when not.
   *
   * @name check_health
   * @summary Check Health
   * @request GET:/_healthz
   */
  check_health = (params: RequestParams = {}) =>
    this.request<CheckHealthData, any>({
      path: `/_healthz`,
      method: "GET",
      ...params,
    });

  /**
   * @description Generate AI content for a specific pickaxe tool. This endpoint uses OpenAI to generate variations based on the tool type, user input, and any additional context provided.
   *
   * @tags dbtn/module:ai_generation
   * @name generate_content
   * @summary Generate Content
   * @request POST:/routes/ai/generate
   */
  generate_content = (data: GenerateRequest, params: RequestParams = {}) =>
    this.request<GenerateContentData, GenerateContentError>({
      path: `/routes/ai/generate`,
      method: "POST",
      body: data,
      type: ContentType.Json,
      ...params,
    });

  /**
   * @description List all available pickaxe tools organized by studio.
   *
   * @tags dbtn/module:ai_generation
   * @name list_tools
   * @summary List Tools
   * @request GET:/routes/ai/tools
   */
  list_tools = (params: RequestParams = {}) =>
    this.request<ListToolsData, any>({
      path: `/routes/ai/tools`,
      method: "GET",
      ...params,
    });
}
