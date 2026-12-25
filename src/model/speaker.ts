import {writable} from "svelte/store";

const {subscribe, set, update} = writable<Speaker[]>([]);

export interface ParagraphStyle {
    color: string;
    lineBreakNum: number;
}

export function createInitParagraph(color: string = "", lineBreakNum: number = 0): ParagraphStyle {
    return {
        color,
        lineBreakNum
    }
}

export interface Speaker {
    identity: string;
    name: string;
    paragraph: ParagraphStyle;
}

function addSpeaker(speaker: Omit<Speaker, "paragraph"> & { paragraph?: ParagraphStyle }) {
    update(function (state) {
        if (state.findIndex((s) => s.identity === speaker.identity) === -1) {
            state.push({
                ...speaker,
                paragraph: speaker.paragraph ?? createInitParagraph()
            });
        }
        return state;
    });
}

export const speakerStore = {
    subscribe: subscribe,
    addSpeaker,
    set,
    clear: function () {
        set([])
    }
}