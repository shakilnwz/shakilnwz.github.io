<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { useThreeStage } from '../../composables/useThreeStage';

const props = defineProps({
    name: {
        type: String,
        required: true,
    },
    interactive: Boolean,
    ariaLabel: String,
});

const slotRef = ref(null);
const { registerSlot, applyOrbitDelta, applyHoverPointer } = useThreeStage();

const dragState = {
    active: false,
    pointerId: null,
    lastX: 0,
    lastY: 0,
};

onMounted(() => {
    if (slotRef.value) {
        registerSlot(props.name, slotRef.value);
    }
});

onUnmounted(() => {
    registerSlot(props.name, null);
});

const handlePointerDown = (event) => {
    if (!props.interactive) return;
    dragState.active = true;
    dragState.pointerId = event.pointerId;
    dragState.lastX = event.clientX;
    dragState.lastY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
};

const handlePointerMove = (event) => {
    if (!props.interactive) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
        const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
        applyHoverPointer(nx, ny);
    }

    if (!dragState.active || dragState.pointerId !== event.pointerId) return;
    const dx = event.clientX - dragState.lastX;
    const dy = event.clientY - dragState.lastY;
    dragState.lastX = event.clientX;
    dragState.lastY = event.clientY;
    applyOrbitDelta(dx, dy);
};

const handlePointerEnd = (event) => {
    if (!props.interactive) return;
    if (dragState.pointerId !== event.pointerId) return;
    dragState.active = false;
    dragState.pointerId = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
    }
};

const handlePointerLeave = () => {
    if (!props.interactive) return;
    applyHoverPointer(0, 0);
};
</script>

<template>
    <div
        ref="slotRef"
        :data-stage-slot="name"
        :role="interactive ? 'img' : undefined"
        :aria-label="interactive ? ariaLabel : undefined"
        :class="[
            interactive ? 'cursor-grab touch-none select-none active:cursor-grabbing' : '',
            $attrs.class,
        ]"
        @pointerdown="handlePointerDown"
        @pointermove="handlePointerMove"
        @pointerup="handlePointerEnd"
        @pointercancel="handlePointerEnd"
        @pointerleave="handlePointerLeave"
    >
        <slot />
    </div>
</template>
