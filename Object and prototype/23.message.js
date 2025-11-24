// new MessageEvent(type, options)
// Creates a new message event object
// Does NOT send it - just creates the message


const fakeNews = new MessageChannel("message", {
    data: { platform: 'win32' },  // The actual content
    bubbles: false,   // Don't bubble up
    cancelable: true, // Can be cancelled
    origin: 'https://example.com',   // Where it came from
    lastEventId: '123',              // For server-sent events
    source: window,                  // Who sent it
    ports: []                        // For message channels
});