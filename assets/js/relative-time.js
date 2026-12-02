;(() => {
    if (window.freetimeRelativeTime) {
        window.freetimeRelativeTime.update()
        return
    }

    const relative = new Intl.RelativeTimeFormat('en', { numeric: 'always' })
    const units = [
        [60, 1, 'second'],
        [3600, 60, 'minute'],
        [86400, 3600, 'hour'],
        [604800, 86400, 'day'],
        [2592000, 604800, 'week'],
        [31536000, 2592000, 'month'],
        [Infinity, 31536000, 'year'],
    ]

    function update() {
        const now = Date.now()
        document
            .querySelectorAll('.summer-pagefooter__time time[datetime]')
            .forEach((time) => {
                const timestamp = Date.parse(time.getAttribute('datetime'))
                if (!Number.isFinite(timestamp)) return
                const seconds = (timestamp - now) / 1000
                const [limit, divisor, unit] = units.find(
                    ([limit]) => Math.abs(seconds) < limit
                )
                time.textContent =
                    Math.abs(seconds) < 45
                        ? 'just now'
                        : relative.format(Math.trunc(seconds / divisor), unit)
                time.title = new Date(timestamp).toLocaleString('en', {
                    dateStyle: 'full',
                    timeStyle: 'long',
                })
            })
    }

    window.freetimeRelativeTime = { update }
    document.addEventListener('docmd:page-mounted', update)
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) update()
    })
    window.setInterval(update, 60000)
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', update, { once: true })
    } else {
        update()
    }
})()
