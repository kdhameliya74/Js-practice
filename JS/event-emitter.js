class EventEmitter {
    listeners = {};

    on(event, listener) {
        if (this.listeners[event]) {
            throw Error("Event is already registered")
        }

        if (event && listener) {
            this.listeners[event] = listener;
        }
    }
    off(event, listener) {
        const hasEvent = this.listeners[event];
        if (hasEvent) {
            console.log(event + "event is removed")
            delete this.listeners[event];
        }
    }
    emit(event, ...args) {
        const listener = this.listeners[event];
        if (listener) {
            listener(...args)
        } else {
            throw Error("Event is on available");
        }
    }
}


const eventEmitter = new EventEmitter();

eventEmitter.on("start", (name) => { console.log("Exection of this event: " + name) })


eventEmitter.emit('start', 1)
eventEmitter.emit('start', 2)
eventEmitter.off('start')
// eventEmitter.emit('start')