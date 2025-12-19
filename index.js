class CountdownTimer {
  constructor({ selector, targetDate }) {
    this.timerRef = document.querySelector(selector);
    if (!this.timerRef) return;

    this.targetDate = targetDate;

    this.refs = {
      days: this.timerRef.querySelector('[data-value="days"]'),
      hours: this.timerRef.querySelector('[data-value="hours"]'),
      mins: this.timerRef.querySelector('[data-value="mins"]'),
      secs: this.timerRef.querySelector('[data-value="secs"]'),
    };

    this.start();
  }

  start() {
    this.updateTimer();
    this.intervalId = setInterval(() => this.updateTimer(), 1000);
  }

  updateTimer() {
    const time = this.targetDate - Date.now();

    if (time <= 0) {
      clearInterval(this.intervalId);
      this.updateValues(0, 0, 0, 0);
      return;
    }

    const days = Math.floor(time / (1000 * 60 * 60 * 24));
    const hours = Math.floor((time % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((time % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((time % (1000 * 60)) / 1000);

    this.updateValues(days, hours, mins, secs);
  }

  updateValues(days, hours, mins, secs) {
    this.refs.days.textContent = days;
    this.refs.hours.textContent = String(hours).padStart(2, "0");
    this.refs.mins.textContent = String(mins).padStart(2, "0");
    this.refs.secs.textContent = String(secs).padStart(2, "0");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const now = new Date();
  let targetDate = new Date(now.getFullYear(), 11, 31, 23, 59, 59);
  if (now > targetDate) {
    targetDate = new Date(now.getFullYear() + 1, 11, 31, 23, 59, 59);
  }

  new CountdownTimer({
    selector: "#timer-1",
    targetDate,
  });
});
