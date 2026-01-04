import { Link } from "@tanstack/react-router"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "./ui/navigation-menu"
import { CreateMeetingRoomDialog } from "./create-meeting-room-dialog"

export const Header = () => {
  return (
    <div className='w-full border-b'>
      <div className='w-6xl mx-auto'>
        <NavigationMenu className="p-4">
          <NavigationMenuList className='flex-wrap'>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
              <Link to="/">Home</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem className='flex justify-start items-center'>
              <CreateMeetingRoomDialog />
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  )
}