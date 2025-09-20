import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface IProps {
  open: boolean;
  onOpenChange: () => void;
  trigger?: React.ReactNode;
  onContinue: (id?: string) => void;
}

export function OCRAlertDialog({
  open,
  trigger,
  onOpenChange,
  onContinue,
}: IProps) {
  const handleOnClick = () => {
    if (onContinue) {
      onContinue();
    }
  };
  return (//Hiển thị dialog khi nhấn nút Clear trash
    <AlertDialog open={open} onOpenChange={onOpenChange}> 
      <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your item
            and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleOnClick}>
            Continue
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
