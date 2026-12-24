// Debounce: run a function only after calls have stopped for a given delay.
// Useful for search inputs, resize handlers, and other frequently fired events.

function debounce(callback, delay) {
    let timerId;

    return function (...args) {
        // Each new call cancels the previous scheduled execution.
        clearTimeout(timerId);

        // Preserve the receiver and arguments from the latest call.
        timerId = setTimeout(() => {
            callback.apply(this, args);
        }, delay);
    };
}

// Example: only the final search query is logged after typing pauses.
const search = debounce((query) => {
    console.log("Searching for:", query);
}, 500);

// Try these calls: only "javascript" is logged after 500ms.
search("java");
search("javascript");

// Exercise:
// 1. Change the delay to 1000ms and observe the behavior.
// 2. Try calling search("closures") after a short pause.
// 3. Explain why timerId remains available between calls (closure).
