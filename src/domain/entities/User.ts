interface UserProps {
    name: string;
    email: string;
    passwordHash: string;
    role: 'Student' | 'Instructor' | 'Admin';
}

export class User {
    public readonly id: string;
    private readonly props: UserProps;

    constructor(props: UserProps,id?: string) {
        if (!props.name || props.name.trim() === '') {
            throw new Error('Name cannot be empty');
        }
        if (!props.email || !props.email.includes('@')) {
            throw new Error('Invalid email format');
        }
        this.id = id || crypto.randomUUID();
        this.props = props;
    }

    get name(): string { return this.props.name; }
    get email(): string { return this.props.email; }
    get passwordHash(): string { return this.props.passwordHash; }
    get role(): string { return this.props.role; }
}