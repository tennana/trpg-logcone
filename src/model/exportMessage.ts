import {derived} from "svelte/store";
import type {Message} from "./say";
import {sayStore} from "./say";
import type {Speaker} from "./speaker";
import {speakerStore} from "./speaker";

export interface ConcatMessage extends Message {
    name: string;
    speakerSetting: Speaker | undefined;
}

export const exportMessageStore = derived([sayStore, speakerStore], ([$messages, $speakers]): ConcatMessage[] => {
    return $messages.map(message => {
        const speaker = $speakers.find(speaker => speaker.identity === message.speaker);
        return {...message, name: message.overrideName || speaker?.name || "", speakerSetting: speaker};
    });
});