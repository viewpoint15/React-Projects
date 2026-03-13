const today = new Date();

function FormatDate(date) {
    return new Intl.DateTimeFormat(
        'en-US',
        { weekday: 'long',
            hour:'numeric',
            minute:'2-digit',
            second:'2-digit',
            hour12: true
         }
    ).format(date);
}

export default function TodoList1() {
    return (
        <h1>To Do List for {FormatDate(today)}</h1>
    );
}


