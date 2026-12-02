const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const test = require('node:test')

const source = fs.readFileSync(
    path.join(__dirname, '../assets/js/relative-time.js'),
    'utf8'
)
const now = Date.parse('2026-11-30T12:00:00Z')

function setup(dates, readyState = 'complete') {
    const times = dates.map((datetime) => ({
        datetime,
        textContent: 'original date',
        getAttribute(name) {
            return name === 'datetime' ? this.datetime : null
        },
    }))
    const events = {}
    const timers = []
    const document = {
        readyState,
        hidden: false,
        querySelectorAll(selector) {
            assert.equal(selector, '.summer-pagefooter__time time[datetime]')
            return times
        },
        addEventListener(name, callback) {
            events[name] = callback
        },
    }
    let clock = now
    const context = vm.createContext({
        document,
        window: {
            setInterval(callback, delay) {
                timers.push({ callback, delay })
            },
        },
        Intl,
        Date: class extends Date {
            static now() {
                return clock
            }
        },
    })
    vm.runInContext(source, context)
    return {
        times,
        events,
        timers,
        document,
        context,
        advance: (ms) => {
            clock += ms
        },
    }
}

for (const [seconds, expected] of [
    [20, 'just now'],
    [45, '45 seconds ago'],
    [120, '2 minutes ago'],
    [7200, '2 hours ago'],
    [172800, '2 days ago'],
    [1209600, '2 weeks ago'],
    [5184000, '2 months ago'],
    [63072000, '2 years ago'],
    [-7200, 'in 2 hours'],
]) {
    test(`formats ${seconds} seconds as ${expected}`, () => {
        const datetime = new Date(now - seconds * 1000).toISOString()
        const { times } = setup([datetime])
        assert.equal(times[0].textContent, expected)
        assert.equal(times[0].datetime, datetime)
        assert.ok(
            times[0].title.includes('2024') || times[0].title.includes('2026')
        )
    })
}

test('invalid dates retain their original content', () => {
    assert.equal(setup(['invalid']).times[0].textContent, 'original date')
})

test('updates after page mount, minute interval and returning to the tab', () => {
    const state = setup([new Date(now - 120000).toISOString()])
    assert.equal(state.timers[0].delay, 60000)
    state.advance(60000)
    state.timers[0].callback()
    assert.equal(state.times[0].textContent, '3 minutes ago')
    state.times.push({
        datetime: new Date(now - 86400000).toISOString(),
        getAttribute() {
            return this.datetime
        },
    })
    state.events['docmd:page-mounted']()
    assert.equal(state.times[1].textContent, '1 day ago')
    state.advance(60000)
    state.events.visibilitychange()
    assert.equal(state.times[0].textContent, '4 minutes ago')
})

test('re-execution does not duplicate timers', () => {
    const state = setup([new Date(now - 120000).toISOString()])
    vm.runInContext(source, state.context)
    assert.equal(state.timers.length, 1)
})

test('waits for DOM readiness and tolerates pages without metadata', () => {
    const state = setup([new Date(now - 120000).toISOString()], 'loading')
    assert.equal(state.times[0].textContent, 'original date')
    state.events.DOMContentLoaded()
    assert.equal(state.times[0].textContent, '2 minutes ago')
    assert.doesNotThrow(() => setup([]))
})
