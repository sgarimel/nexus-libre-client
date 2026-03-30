import { memo, useMemo, useCallback } from 'react';
import { tConvoUpdateSchema } from 'librechat-data-provider';
import type { TConversation } from 'librechat-data-provider';
import { useChatContext } from '~/Providers/ChatContext';
import { useLocalize } from '~/hooks';
import { cn } from '~/utils';

const INSTANT_MODEL = 'moonshotai/kimi-k2.5';
const THINKING_MODEL = 'moonshotai/kimi-k2-thinking';

function ThinkingToggle() {
  const localize = useLocalize();
  const { conversation, setConversation } = useChatContext();
  const isThinking = useMemo(
    () => conversation?.model === THINKING_MODEL,
    [conversation?.model],
  );

  const setMode = useCallback(
    (thinking: boolean) => {
      const nextModel = thinking ? THINKING_MODEL : INSTANT_MODEL;
      if (conversation?.model === nextModel) {
        return;
      }
      setConversation(
        (prev) =>
          tConvoUpdateSchema.parse({
            ...prev,
            model: nextModel,
          }) as TConversation,
      );
    },
    [conversation?.model, setConversation],
  );

  return (
    <div
      role="tablist"
      aria-label={localize('com_ui_response_mode')}
      className="flex shrink-0 items-center rounded-full border border-border-light bg-surface-secondary p-0.5 dark:border-white/10 dark:bg-white/5"
    >
      <button
        type="button"
        role="tab"
        aria-selected={!isThinking}
        onClick={() => setMode(false)}
        className={cn(
          'rounded-full px-3 py-1 text-xs font-medium transition-colors duration-150',
          !isThinking
            ? 'bg-presentation text-text-primary shadow-sm dark:bg-white/10 dark:text-white'
            : 'text-text-secondary hover:text-text-primary',
        )}
      >
        {localize('com_ui_mode_instant')}
      </button>
      <button
        type="button"
        role="tab"
        aria-selected={isThinking}
        onClick={() => setMode(true)}
        className={cn(
          'rounded-full px-3 py-1 text-xs font-medium transition-colors duration-150',
          isThinking
            ? 'bg-presentation text-text-primary shadow-sm dark:bg-white/10 dark:text-white'
            : 'text-text-secondary hover:text-text-primary',
        )}
      >
        {localize('com_ui_mode_thinking')}
      </button>
    </div>
  );
}

export default memo(ThinkingToggle);
