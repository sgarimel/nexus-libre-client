const { logger } = require('@librechat/data-schemas');
const { EModelEndpoint, getEnabledEndpoints } = require('librechat-data-provider');
const {
  getAnthropicModels,
  getBedrockModels,
  getOpenAIModels,
  getGoogleModels,
} = require('@librechat/api');
const { getAppConfig } = require('./app');

/**
 * Loads the default models for the application.
 * @async
 * @function
 * @param {ServerRequest} req - The Express request object.
 */
async function loadDefaultModels(req) {
  try {
    const appConfig = req.config ?? (await getAppConfig({ role: req.user?.role }));
    const vertexConfig = appConfig?.endpoints?.[EModelEndpoint.anthropic]?.vertexConfig;

    const enabled = new Set(getEnabledEndpoints());

    const [openAI, anthropic, azureOpenAI, assistants, azureAssistants, google, bedrock] =
      await Promise.all([
        enabled.has(EModelEndpoint.openAI)
          ? getOpenAIModels({ user: req.user.id }).catch((error) => {
              logger.error('Error fetching OpenAI models:', error);
              return [];
            })
          : Promise.resolve([]),
        enabled.has(EModelEndpoint.anthropic)
          ? getAnthropicModels({ user: req.user.id, vertexModels: vertexConfig?.modelNames }).catch(
              (error) => {
                logger.error('Error fetching Anthropic models:', error);
                return [];
              },
            )
          : Promise.resolve([]),
        enabled.has(EModelEndpoint.azureOpenAI)
          ? getOpenAIModels({ user: req.user.id, azure: true }).catch((error) => {
              logger.error('Error fetching Azure OpenAI models:', error);
              return [];
            })
          : Promise.resolve([]),
        enabled.has(EModelEndpoint.assistants)
          ? getOpenAIModels({ assistants: true }).catch((error) => {
              logger.error('Error fetching OpenAI Assistants API models:', error);
              return [];
            })
          : Promise.resolve([]),
        enabled.has(EModelEndpoint.azureAssistants)
          ? getOpenAIModels({ azureAssistants: true }).catch((error) => {
              logger.error('Error fetching Azure OpenAI Assistants API models:', error);
              return [];
            })
          : Promise.resolve([]),
        enabled.has(EModelEndpoint.google)
          ? Promise.resolve(getGoogleModels()).catch((error) => {
              logger.error('Error getting Google models:', error);
              return [];
            })
          : Promise.resolve([]),
        enabled.has(EModelEndpoint.bedrock)
          ? Promise.resolve(getBedrockModels()).catch((error) => {
              logger.error('Error getting Bedrock models:', error);
              return [];
            })
          : Promise.resolve([]),
      ]);

    return {
      [EModelEndpoint.openAI]: openAI,
      [EModelEndpoint.google]: google,
      [EModelEndpoint.anthropic]: anthropic,
      [EModelEndpoint.azureOpenAI]: azureOpenAI,
      [EModelEndpoint.assistants]: assistants,
      [EModelEndpoint.azureAssistants]: azureAssistants,
      [EModelEndpoint.bedrock]: bedrock,
    };
  } catch (error) {
    logger.error('Error fetching default models:', error);
    throw new Error(`Failed to load default models: ${error.message}`);
  }
}

module.exports = loadDefaultModels;
