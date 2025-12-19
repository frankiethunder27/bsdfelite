import { CheckHealthData, GenerateContentData, GenerateRequest, ListToolsData } from "./data-contracts";

export namespace Brain {
  /**
   * @description Check health of application. Returns 200 when OK, 500 when not.
   * @name check_health
   * @summary Check Health
   * @request GET:/_healthz
   */
  export namespace check_health {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = CheckHealthData;
  }

  /**
   * @description Generate AI content for a specific pickaxe tool. This endpoint uses OpenAI to generate variations based on the tool type, user input, and any additional context provided.
   * @tags dbtn/module:ai_generation
   * @name generate_content
   * @summary Generate Content
   * @request POST:/routes/ai/generate
   */
  export namespace generate_content {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = GenerateRequest;
    export type RequestHeaders = {};
    export type ResponseBody = GenerateContentData;
  }

  /**
   * @description List all available pickaxe tools organized by studio.
   * @tags dbtn/module:ai_generation
   * @name list_tools
   * @summary List Tools
   * @request GET:/routes/ai/tools
   */
  export namespace list_tools {
    export type RequestParams = {};
    export type RequestQuery = {};
    export type RequestBody = never;
    export type RequestHeaders = {};
    export type ResponseBody = ListToolsData;
  }
}
