## React

Load SCSS globally in a `index.scss` file inside `main.tsx`/`main.jsx` within your app:

```scss
@forward "@db-ux/core-components/build/styles/bundle";
```

Import component:

```typescript
import { DBInput } from "@db-ux/react-core-components";

<DBInput
	label={label}
	placeholder={description}
	description={description}
	onChange={handleChange}
></DBInput>;
```

Information: Date input hasn't been working with Voiceover in previous iOS versions, compare to [React issue](https://github.com/facebook/react/issues/33541), but seems to have been fixed in the meantime according to [WebKit bug](https://bugs.webkit.org/show_bug.cgi?id=294649), and not being able to reproduce it ourselves.
