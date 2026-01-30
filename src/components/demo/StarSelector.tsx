import { component$, useSignal, type PropFunction } from '@builder.io/qwik';

interface StarSelectorProps {
    onSelect$: PropFunction<(rating: number) => void>;
}

export const StarSelector = component$<StarSelectorProps>(({ onSelect$ }) => {
    const hoverRating = useSignal(0);

    return (
        <div class="flex w-full mb-4 justify-end">
            <div class="bg-white rounded-2xl rounded-tr-none px-3 py-2 shadow-sm">
                <div class="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            class="text-2xl focus:outline-none transition-transform hover:scale-110"
                            onMouseEnter$={() => hoverRating.value = star}
                            onMouseLeave$={() => hoverRating.value = 0}
                            onClick$={() => onSelect$(star)}
                            type="button"
                        >
                            <span class={hoverRating.value >= star ? "text-yellow-400" : "text-gray-300"}>
                                ★
                            </span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
});
