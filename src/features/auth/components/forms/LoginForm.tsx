"use client"

import { loginUser } from '@/src/features/auth/auth.actions';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { LockKeyhole, RotateCcwKeyIcon, UserCircle } from 'lucide-react';
import { useActionState } from 'react';
import FouleesLogo from '@/components/common/logo/FouleesLogo';
import ErrorBox from '../../../../../components/common/feedback/ErrorBox';
import { Label } from '@/components/ui/Label';
import ErrorText from '@/components/common/feedback/ErrorText';
import { ReturnLink } from '@/components/ui/ReturnLink';
import CustomLink from '@/components/ui/Customlink';

const LoginForm = () => {
    const [state, action, pending] = useActionState(loginUser, undefined);

    return (
        <main className='
            flex flex-col w-full max-w-md mx-auto my-10 shadow-xl 
            rounded-none overflow-hidden lg:min-h-150
            relative
        '>
            <div className='flex flex-col items-center justify-center w-full p-4 py-6 lg:p-8 gap-6 relative'>
                <ReturnLink href='/' text={`à l'accueil`} className='self-start' />
                <div className="flex flex-col items-center gap-2 mt-4">
                    <FouleesLogo size={140} className="w-15 lg:w-35" />
                </div>
                <form action={action} className='w-full space-y-5' noValidate>
                    {state?.message && (
                        <div className="">
                            <ErrorBox error={state.message} />
                        </div>
                    )}
                    <div className="space-y-2">
                        <Label
                            htmlFor="credentials-email"
                        >
                            Email
                        </Label>
                        <InputGroup>
                            <InputGroupInput
                                name="email"
                                type="email"
                                placeholder="votre@email.com"
                                id="credentials-email"
                                required
                            />
                            <InputGroupAddon>
                                <UserCircle />
                            </InputGroupAddon>
                        </InputGroup>
                        {state?.errors?.email && (
                            <ErrorText>{state.errors.email[0]}</ErrorText>
                        )}
                    </div>

                    <div className="space-y-2">
                        <Label
                            htmlFor="credentials-password"
                        >
                            Mot de passe
                        </Label>
                        <InputGroup>
                            <InputGroupInput
                                name="password"
                                type="password"
                                placeholder="Mot de passe"
                                id="credentials-password"
                                required
                            />
                            <InputGroupAddon>
                                <LockKeyhole />
                            </InputGroupAddon>
                        </InputGroup>

                        <div className="flex justify-between items-center pt-1">
                            {state?.errors?.password ? (
                                <ErrorText>{state.errors.password[0]}</ErrorText>
                            ) : <span></span>}
                            <CustomLink href='/recuperation' text='Mot de passe oublié' linkIcon={RotateCcwKeyIcon} />
                        </div>
                    </div>

                    <div className="space-y-4 pt-2 flex flex-col justify-center">
                        <Button
                            disabled={pending}
                            className="w-full max-w-xs self-center"
                        >
                            {pending ? "Connexion..." : "Se connecter"}
                        </Button>

                        <div className='flex justify-center gap-1 text-sm'>
                            <span className='text-gray-600'>Pas encore adhérent ?</span>
                            <CustomLink href='/contact' text='Contactez-nous' />
                        </div>
                    </div>
                </form>
            </div>
        </main>
    );
}

export default LoginForm;