const Redis = require('ioredis');

class EventEmitter {
  constructor() {
    this.redis = new Redis(process.env.REDIS_URL || 'redis://redis:6379');
    this.publisher = this.redis.duplicate();
    this.subscriber = this.redis.duplicate();
  }

  async publish(eventType, data) {
    const event = {
      type: eventType,
      data,
      timestamp: new Date().toISOString(),
      id: Math.random().toString(36).substr(2, 9)
    };
    
    await this.publisher.publish('events', JSON.stringify(event));
    console.log(`Event published: ${eventType}`);
  }

  subscribe(callback) {
    this.subscriber.subscribe('events');
    this.subscriber.on('message', (channel, message) => {
      if (channel === 'events') {
        callback(JSON.parse(message));
      }
    });
  }
}

module.exports = new EventEmitter();