import { component$, Slot } from '@builder.io/qwik';

export const PhoneMockup = component$(() => {
    return (
        <div class="relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl">
            <div class="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
            <div class="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
            <div class="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
            <div class="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
            <div class="rounded-[2rem] overflow-hidden w-full h-full bg-[#e5ddd5] relative">
                {/* Status Bar */}
                <div class="absolute top-0 w-full h-8 bg-[#054d44] opacity-90 z-20 flex justify-between items-center px-4">
                    <div class="text-[10px] text-white font-bold">9:41</div>
                    <div class="flex gap-1">
                        <div class="w-3 h-3 bg-white rounded-full opacity-20"></div>
                        <div class="w-3 h-3 bg-white rounded-full opacity-20"></div>
                    </div>
                </div>
                {/* Header */}
                <div class="absolute top-8 w-full h-14 bg-[#075e54] z-10 flex items-center px-3 gap-2 shadow-md">
                    <div class="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs font-bold text-green-800">FB</div>
                    <div class="flex-1">
                        <div class="text-white font-bold text-sm">FeedBot Assis...</div>
                        <div class="text-green-100 text-[10px]">en línea</div>
                    </div>
                </div>

                {/* Content Area */}
                <div class="pt-24 pb-4 px-3 h-full overflow-y-auto scrollbar-hide flex flex-col">
                    <Slot />
                </div>

                {/* Home Indicator */}
                <div class="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1/3 h-1 bg-gray-400 rounded-full z-20"></div>
            </div>
        </div>
    );
});
