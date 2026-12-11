# Inertia

## Respond with a page

An Inertia page names a frontend component and supplies its props from Java.
The first visit returns an HTML shell. Subsequent Inertia visits can use JSON
page responses.

## Handle form submissions

After a successful write, redirect the browser to a page route. The Tasks starter
also demonstrates how validation errors can survive a redirect and reach the
form as page props.
